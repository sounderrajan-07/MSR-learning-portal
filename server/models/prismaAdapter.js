import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';

const MODEL_REGISTRY = new Map();

function normalizeId(val) {
  if (val && typeof val === 'object' && !Array.isArray(val) && !(val instanceof Date)) {
    if (val._id) return String(val._id);
    if (val.id) return String(val.id);
  }
  return val;
}

function toPrismaWhere(filter = {}) {
  if (!filter || typeof filter !== 'object') return {};
  const where = {};
  for (const [rawKey, rawVal] of Object.entries(filter)) {
    if (rawKey === '$or' && Array.isArray(rawVal)) {
      where.OR = rawVal.map((sub) => toPrismaWhere(sub));
      continue;
    }
    if (rawKey === '$and' && Array.isArray(rawVal)) {
      where.AND = rawVal.map((sub) => toPrismaWhere(sub));
      continue;
    }
    const key = rawKey === '_id' ? 'id' : rawKey;
    if (rawVal === undefined) continue;
    if (rawVal === null || typeof rawVal !== 'object' || rawVal instanceof Date) {
      where[key] = rawVal;
      continue;
    }
    if (rawVal._id || rawVal.id) {
      where[key] = String(rawVal._id || rawVal.id);
      continue;
    }
    const cond = {};
    for (const [op, opVal] of Object.entries(rawVal)) {
      if (op === '$in') cond.in = (opVal || []).map((v) => String(normalizeId(v)));
      else if (op === '$nin') cond.notIn = (opVal || []).map((v) => String(normalizeId(v)));
      else if (op === '$ne') cond.not = normalizeId(opVal);
      else if (op === '$gt') cond.gt = opVal;
      else if (op === '$gte') cond.gte = opVal;
      else if (op === '$lt') cond.lt = opVal;
      else if (op === '$lte') cond.lte = opVal;
      else if (op === '$regex') {
        cond.contains = opVal instanceof RegExp ? opVal.source : String(opVal);
        if (rawVal.$options?.includes('i') || (opVal instanceof RegExp && opVal.ignoreCase)) {
          cond.mode = 'insensitive';
        }
      } else if (op !== '$options') {
        cond[op] = opVal;
      }
    }
    if (Object.keys(cond).length > 0) where[key] = cond;
  }
  return where;
}

function toPrismaOrderBy(sortArg) {
  if (!sortArg) return undefined;
  if (typeof sortArg === 'string') {
    return sortArg
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => {
        const desc = part.startsWith('-');
        const field = (desc ? part.slice(1) : part).replace(/^_id$/, 'id');
        return { [field]: desc ? 'desc' : 'asc' };
      });
  }
  if (typeof sortArg === 'object') {
    return Object.entries(sortArg).map(([k, v]) => ({
      [k === '_id' ? 'id' : k]: v === -1 || v === 'desc' ? 'desc' : 'asc',
    }));
  }
  return undefined;
}

function attachDocHelpers(row, modelName, delegate, isLean) {
  if (!row) return null;
  const doc = { ...row, _id: row.id };
  if (isLean) return doc;

  Object.defineProperty(doc, 'save', {
    enumerable: false,
    value: async function save() {
      const data = { ...this };
      delete data._id;
      delete data.id;
      delete data.createdAt;
      delete data.updatedAt;
      const updated = await delegate.update({ where: { id: this.id }, data });
      Object.assign(this, updated, { _id: updated.id });
      return this;
    },
  });

  if (modelName === 'User') {
    Object.defineProperty(doc, 'comparePassword', {
      enumerable: false,
      value: async function comparePassword(plainPassword) {
        return bcrypt.compare(plainPassword, this.passwordHash);
      },
    });
    Object.defineProperty(doc, 'isLocked', {
      enumerable: false,
      value: function isLocked() {
        return Boolean(this.lockUntil && new Date(this.lockUntil) > new Date());
      },
    });
  }

  return doc;
}

function applySelect(doc, selectStr) {
  if (!doc || !selectStr || typeof selectStr !== 'string') return doc;
  const parts = selectStr.trim().split(/\s+/).filter(Boolean);
  const excludes = parts.filter((p) => p.startsWith('-')).map((p) => p.slice(1));
  const includes = parts.filter((p) => !p.startsWith('-') && !p.startsWith('+'));
  if (excludes.length === 0 && includes.length === 0) return doc;

  let out;
  if (includes.length > 0) {
    out = { _id: doc._id, id: doc.id };
    for (const f of includes) out[f] = doc[f];
  } else {
    out = { ...doc };
    for (const f of excludes) delete out[f];
  }

  for (const method of ['save', 'comparePassword', 'isLocked']) {
    if (typeof doc[method] === 'function') {
      Object.defineProperty(out, method, {
        enumerable: false,
        value: doc[method],
      });
    }
  }
  return out;
}

async function resolvePopulates(docs, populates, refMap) {
  if (!populates.length || !docs.length) return docs;
  for (const pop of populates) {
    const field = typeof pop === 'string' ? pop : pop.path;
    const select = typeof pop === 'object' ? pop.select : '';
    const refModelName = refMap[field];
    const refModel = MODEL_REGISTRY.get(refModelName);
    if (!refModel) continue;

    const ids = [...new Set(docs.map((d) => d[field]).filter(Boolean).map(String))];
    if (!ids.length) continue;

    const targets = await refModel.find({ _id: { $in: ids } }).select(select).lean();
    const map = new Map(targets.map((t) => [String(t._id), t]));
    for (const d of docs) {
      if (d[field]) {
        d[field] = map.get(String(d[field])) || d[field];
      }
    }
  }
  return docs;
}

function buildUpdateData(existing, update = {}) {
  const data = {};
  const hasOperators = Object.keys(update).some((k) => k.startsWith('$'));

  const assignPlain = (obj) => {
    for (const [k, v] of Object.entries(obj)) {
      if (k === '_id' || k === 'id') continue;
      data[k] = v && typeof v === 'object' && v._id ? String(v._id) : v;
    }
  };

  if (!hasOperators) {
    assignPlain(update);
    return data;
  }

  if (update.$set) assignPlain(update.$set);
  if (update.$inc) {
    for (const [k, v] of Object.entries(update.$inc)) {
      data[k] = { increment: Number(v) };
    }
  }
  if (update.$addToSet && existing) {
    for (const [k, v] of Object.entries(update.$addToSet)) {
      const arr = Array.isArray(existing[k]) ? [...existing[k]] : [];
      const val = normalizeId(v);
      if (!arr.map(String).includes(String(val))) arr.push(val);
      data[k] = arr;
    }
  }
  if (update.$push && existing) {
    for (const [k, v] of Object.entries(update.$push)) {
      const arr = Array.isArray(existing[k]) ? [...existing[k]] : [];
      arr.push(normalizeId(v));
      data[k] = arr;
    }
  }
  if (update.$pull && existing) {
    for (const [k, v] of Object.entries(update.$pull)) {
      const arr = Array.isArray(existing[k]) ? [...existing[k]] : [];
      const val = normalizeId(v);
      data[k] = arr.filter((item) => String(normalizeId(item)) !== String(val));
    }
  }
  return data;
}

class PrismaQuery {
  constructor(execFn, modelName, delegate, refMap, isSingle = false) {
    this._execFn = execFn;
    this._modelName = modelName;
    this._delegate = delegate;
    this._refMap = refMap;
    this._isSingle = isSingle;
    this._sort = undefined;
    this._limit = undefined;
    this._skip = undefined;
    this._select = '';
    this._populates = [];
    this._lean = false;
  }
  sort(s) { this._sort = s; return this; }
  limit(n) { this._limit = Number(n); return this; }
  skip(n) { this._skip = Number(n); return this; }
  select(s) { this._select = s || ''; return this; }
  populate(path, select) {
    this._populates.push(typeof path === 'string' ? { path, select } : path);
    return this;
  }
  lean() { this._lean = true; return this; }
  async exec() {
    const raw = await this._execFn({
      orderBy: toPrismaOrderBy(this._sort),
      take: this._limit,
      skip: this._skip,
    });
    if (this._isSingle) {
      if (!raw) return null;
      const doc = attachDocHelpers(raw, this._modelName, this._delegate, this._lean);
      await resolvePopulates([doc], this._populates, this._refMap);
      return applySelect(doc, this._select);
    }
    const docs = raw.map((r) => attachDocHelpers(r, this._modelName, this._delegate, this._lean));
    await resolvePopulates(docs, this._populates, this._refMap);
    return this._select ? docs.map((d) => applySelect(d, this._select)) : docs;
  }
  then(resolve, reject) {
    return this.exec().then(resolve, reject);
  }
}

export function createPrismaModel(modelName, delegateKey, refMap = {}) {
  const delegate = prisma[delegateKey];

  const sanitizeInput = (obj = {}) => {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (k === '_id' || k === 'id' || v === undefined) continue;
      if (v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date) && v._id) {
        out[k] = String(v._id);
      } else {
        out[k] = v;
      }
    }
    return out;
  };

  const model = {
    find(filter = {}) {
      const where = toPrismaWhere(filter);
      return new PrismaQuery(
        (opts) => delegate.findMany({ where, ...opts }),
        modelName,
        delegate,
        refMap,
        false
      );
    },
    findOne(filter = {}) {
      const where = toPrismaWhere(filter);
      return new PrismaQuery(
        (opts) => delegate.findFirst({ where, orderBy: opts.orderBy }),
        modelName,
        delegate,
        refMap,
        true
      );
    },
    findById(id) {
      return new PrismaQuery(
        () => (id ? delegate.findUnique({ where: { id: String(normalizeId(id)) } }) : null),
        modelName,
        delegate,
        refMap,
        true
      );
    },
    async create(input) {
      if (Array.isArray(input)) {
        const created = [];
        for (const item of input) {
          const row = await delegate.create({ data: sanitizeInput(item) });
          created.push(attachDocHelpers(row, modelName, delegate, false));
        }
        return created;
      }
      const row = await delegate.create({ data: sanitizeInput(input) });
      return attachDocHelpers(row, modelName, delegate, false);
    },
    async insertMany(items = []) {
      return this.create(items);
    },
    findByIdAndUpdate(id, update, _opts = {}) {
      return new PrismaQuery(
        async () => {
          const existing = await delegate.findUnique({ where: { id: String(normalizeId(id)) } });
          if (!existing) return null;
          const data = buildUpdateData(existing, update);
          return delegate.update({ where: { id: existing.id }, data });
        },
        modelName,
        delegate,
        refMap,
        true
      );
    },
    findOneAndUpdate(filter, update, opts = {}) {
      return new PrismaQuery(
        async () => {
          const where = toPrismaWhere(filter);
          const existing = await delegate.findFirst({ where });
          if (!existing) {
            if (!opts.upsert) return null;
            const base = {};
            for (const [k, v] of Object.entries(filter || {})) {
              if (!k.startsWith('$') && (typeof v !== 'object' || v === null)) {
                base[k === '_id' ? 'id' : k] = v;
              }
            }
            const merged = { ...base, ...buildUpdateData({}, update) };
            return delegate.create({ data: sanitizeInput(merged) });
          }
          const data = buildUpdateData(existing, update);
          return delegate.update({ where: { id: existing.id }, data });
        },
        modelName,
        delegate,
        refMap,
        true
      );
    },
    findByIdAndDelete(id) {
      return new PrismaQuery(
        async () => {
          const existing = await delegate.findUnique({ where: { id: String(normalizeId(id)) } });
          if (!existing) return null;
          await delegate.delete({ where: { id: existing.id } });
          return existing;
        },
        modelName,
        delegate,
        refMap,
        true
      );
    },
    findOneAndDelete(filter) {
      return new PrismaQuery(
        async () => {
          const where = toPrismaWhere(filter);
          const existing = await delegate.findFirst({ where });
          if (!existing) return null;
          await delegate.delete({ where: { id: existing.id } });
          return existing;
        },
        modelName,
        delegate,
        refMap,
        true
      );
    },
    async deleteMany(filter = {}) {
      const where = toPrismaWhere(filter);
      return delegate.deleteMany({ where });
    },
    async updateMany(filter = {}, update = {}) {
      const where = toPrismaWhere(filter);
      const data = buildUpdateData({}, update);
      return delegate.updateMany({ where, data });
    },
    async countDocuments(filter = {}) {
      const where = toPrismaWhere(filter);
      return delegate.count({ where });
    },
    async exists(filter = {}) {
      const count = await this.countDocuments(filter);
      return count > 0 ? { _id: true } : null;
    },
  };

  MODEL_REGISTRY.set(modelName, model);
  return model;
}
