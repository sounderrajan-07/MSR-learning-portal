import vm from 'node:vm';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const JUDGE0_LANG_IDS = {
  c: 50,
  cpp: 54,
  python: 71,
  javascript: 63,
};

/**
 * Executes code via Judge0 API if configured, otherwise uses a safe local dev runner.
 */
export async function executeCode({ language, code, stdin = '' }) {
  const start = Date.now();
  const apiUrl = process.env.JUDGE0_API_URL;
  const apiKey = process.env.JUDGE0_API_KEY;

  if (apiUrl && apiKey && JUDGE0_LANG_IDS[language]) {
    try {
      const res = await fetch(`${apiUrl}/submissions?base64_encoded=false&wait=true`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': apiKey,
        },
        body: JSON.stringify({
          language_id: JUDGE0_LANG_IDS[language],
          source_code: code,
          stdin,
        }),
      });
      const data = await res.json();
      return {
        stdout: data.stdout || '',
        stderr: data.stderr || data.compile_output || '',
        executionTimeMs: Math.round((Number(data.time) || 0) * 1000),
        status: data.status?.description || 'Completed',
      };
    } catch (err) {
      // Fall back to local runner if remote Judge0 fails
      console.warn('[CodeRunner] Judge0 request failed, falling back to local runner:', err.message);
    }
  }

  // Local dev runner
  if (language === 'javascript') {
    return runJavaScriptLocal(code, stdin, start);
  }

  if (language === 'python') {
    return runPythonLocal(code, stdin, start);
  }

  // C / C++ fallback message when g++/gcc or Judge0 isn't configured
  return {
    stdout: '',
    stderr: `Local compiler for ${language.toUpperCase()} is not configured. Set JUDGE0_API_URL and JUDGE0_API_KEY in .env to run ${language.toUpperCase()} remotely.`,
    executionTimeMs: Date.now() - start,
    status: 'Runner Unavailable',
  };
}

function runJavaScriptLocal(code, stdin, start) {
  let stdout = '';
  const stdinLines = String(stdin).split(/\r?\n/);
  let lineIdx = 0;

  const sandbox = {
    console: {
      log: (...args) => {
        stdout += args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ') + '\n';
      },
      error: (...args) => {
        stdout += args.map(String).join(' ') + '\n';
      },
    },
    readline: () => stdinLines[lineIdx++] ?? '',
    INPUT: stdin,
  };

  try {
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox, { timeout: 2000 });
    return {
      stdout: stdout.trimEnd(),
      stderr: '',
      executionTimeMs: Date.now() - start,
      status: 'Accepted',
    };
  } catch (err) {
    return {
      stdout: stdout.trimEnd(),
      stderr: err.message || 'Runtime Error',
      executionTimeMs: Date.now() - start,
      status: 'Runtime Error',
    };
  }
}

async function runPythonLocal(code, stdin, start) {
  const tmpFile = path.join(os.tmpdir(), `msr_run_${Date.now()}_${Math.random().toString(36).slice(2)}.py`);
  try {
    await fs.writeFile(tmpFile, code, 'utf8');
    const { stdout, stderr } = await execFileAsync('python', [tmpFile], {
      input: stdin,
      timeout: 3000,
    });
    return {
      stdout: (stdout || '').trimEnd(),
      stderr: (stderr || '').trimEnd(),
      executionTimeMs: Date.now() - start,
      status: stderr ? 'Runtime Error' : 'Accepted',
    };
  } catch (err) {
    const msg = err.stderr || err.message || 'Python execution failed';
    return {
      stdout: (err.stdout || '').trimEnd(),
      stderr: msg.includes('ENOENT')
        ? 'Python is not installed locally. Configure JUDGE0_API_URL in .env for remote Python execution.'
        : msg,
      executionTimeMs: Date.now() - start,
      status: 'Runtime Error',
    };
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}
