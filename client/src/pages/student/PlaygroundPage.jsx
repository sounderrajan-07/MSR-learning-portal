import { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Save, Terminal, Code2, Clock } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LottieAnimation } from '../../components/ui/LottieAnimation';

const STARTERS = {
  javascript: `// MSR Coding Playground (JavaScript)\nfunction greet(name) {\n  return \`Hello, \${name}! Welcome to MSR Learning Portal.\`;\n}\n\nconsole.log(greet('Developer'));\n`,
  python: `# MSR Coding Playground (Python)\ndef greet(name):\n    return f"Hello, {name}! Welcome to MSR Learning Portal."\n\nprint(greet("Developer"))\n`,
  c: `// MSR Coding Playground (C)\n#include <stdio.h>\nint main() {\n  printf("Hello from MSR Learning Portal!\\n");\n  return 0;\n}\n`,
  cpp: `// MSR Coding Playground (C++)\n#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello from MSR Learning Portal!" << endl;\n  return 0;\n}\n`,
  web: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body { font-family: system-ui; padding: 24px; background: #eff6ff; color: #1e3a8a; }\n    .card { background: white; padding: 20px; border-radius: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h2>MSR Web Live Preview</h2>\n    <p id="msg">Edit HTML, CSS, or JS and see live updates!</p>\n  </div>\n  <script>\n    document.getElementById('msg').style.color = '#2563eb';\n  </script>\n</body>\n</html>`,
};

export default function PlaygroundPage() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(() => localStorage.getItem('msr_pg_javascript') || STARTERS.javascript);
  const [stdin, setStdin] = useState('');
  const [output, setOutput] = useState({ stdout: '', stderr: '', executionTimeMs: 0, status: '' });
  const [running, setRunning] = useState(false);
  const [editorTheme, setEditorTheme] = useState('vs-dark');
  const [fontSize, setFontSize] = useState(14);
  const [savedToast, setSavedToast] = useState('');
  const [mobilePane, setMobilePane] = useState('code'); // code | output

  useEffect(() => {
    const saved = localStorage.getItem(`msr_pg_${language}`);
    setCode(saved ?? STARTERS[language]);
    setOutput({ stdout: '', stderr: '', executionTimeMs: 0, status: '' });
  }, [language]);

  const handleCodeChange = (val = '') => {
    setCode(val);
    localStorage.setItem(`msr_pg_${language}`, val);
  };

  const handleRun = async () => {
    if (language === 'web') return;
    setRunning(true);
    try {
      const res = await api.post('/playground/run', { language, code, stdin });
      setOutput(res.data.data);
    } catch (err) {
      setOutput({
        stdout: '',
        stderr: err.response?.data?.message || 'Execution error',
        executionTimeMs: 0,
        status: 'Error',
      });
    } finally {
      setRunning(false);
    }
  };

  const handleReset = () => {
    const starter = STARTERS[language];
    setCode(starter);
    localStorage.setItem(`msr_pg_${language}`, starter);
  };

  const handleSaveSnippet = () => {
    localStorage.setItem(`msr_pg_${language}`, code);
    setSavedToast('Snippet saved!');
    setTimeout(() => setSavedToast(''), 1800);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <Card className="p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white pr-2">
            <Code2 className="w-5 h-5 text-blue-600" /> Coding Playground
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
          >
            <option value="javascript">JavaScript (Node)</option>
            <option value="python">Python 3</option>
            <option value="c">C (GCC)</option>
            <option value="cpp">C++ (G++)</option>
            <option value="web">HTML / CSS / JS Preview</option>
          </select>

          <select
            value={editorTheme}
            onChange={(e) => setEditorTheme(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          >
            <option value="vs-dark">Dark Editor</option>
            <option value="light">Light Editor</option>
          </select>

          <select
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
          >
            <option value={13}>13px</option>
            <option value={14}>14px</option>
            <option value={16}>16px</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          {savedToast && <Badge tone="green">{savedToast}</Badge>}
          <Button variant="outline" size="sm" onClick={handleSaveSnippet}>
            <Save className="w-3.5 h-3.5" /> Save
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </Button>
          {language !== 'web' && (
            <Button size="sm" onClick={handleRun} disabled={running}>
              <Play className="w-3.5 h-3.5" /> {running ? 'Running...' : 'Run Code'}
            </Button>
          )}
        </div>
      </Card>

      {/* Mobile Code | Output Tabs */}
      <div className="lg:hidden grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800">
        <button
          onClick={() => setMobilePane('code')}
          className={`py-2 rounded-xl text-xs font-bold ${
            mobilePane === 'code' ? 'bg-white dark:bg-slate-900 text-blue-700 shadow-xs' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Code Editor
        </button>
        <button
          onClick={() => setMobilePane('output')}
          className={`py-2 rounded-xl text-xs font-bold ${
            mobilePane === 'output' ? 'bg-white dark:bg-slate-900 text-blue-700 shadow-xs' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {language === 'web' ? 'Live Preview' : 'Input & Console'}
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className={`lg:col-span-8 overflow-hidden border border-slate-200 dark:border-slate-800 ${mobilePane === 'code' ? 'block' : 'hidden lg:block'}`}>
          <Editor
            height="460px"
            language={language === 'web' ? 'html' : language}
            theme={editorTheme}
            value={code}
            onChange={handleCodeChange}
            options={{
              fontSize,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
            }}
          />
        </Card>

        <div className={`lg:col-span-4 space-y-4 ${mobilePane === 'output' ? 'block' : 'hidden lg:block'}`}>
          {language === 'web' ? (
            <Card className="overflow-hidden h-[520px] flex flex-col">
              <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold">
                Live Web Preview
              </div>
              <iframe
                title="Web Live Preview"
                sandbox="allow-scripts"
                srcDoc={code}
                className="w-full flex-1 bg-white"
              />
            </Card>
          ) : (
            <>
              <Card className="p-4">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Standard Input (stdin)
                </label>
                <textarea
                  rows={5}
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="Enter optional input lines..."
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
                />
              </Card>

              <Card className="p-4 flex flex-col h-[340px]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                    <Terminal className="w-4 h-4 text-blue-600" /> Console Output
                  </span>
                  {output.status && (
                    <div className="flex items-center gap-2">
                      <Badge tone={output.stderr ? 'red' : 'green'}>{output.status}</Badge>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {output.executionTimeMs}ms
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-1 p-3 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-auto whitespace-pre-wrap">
                  {output.stderr ? (
                    <span className="text-rose-400">{output.stderr}</span>
                  ) : output.stdout ? (
                    output.stdout
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
                      <LottieAnimation name="coding" className="w-28 h-24 mb-2" />
                      <span>Click "Run Code" to see live output...</span>
                    </div>
                  )}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
