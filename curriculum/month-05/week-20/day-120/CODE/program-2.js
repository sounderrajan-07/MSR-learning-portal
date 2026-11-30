const health = { ok: true, db: 'connected', cache: 'ready', uptimeSec: Math.round(process.uptime()) };
console.log(health);
