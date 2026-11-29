import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Bot, Send, X, Trash2, Sparkles } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../ui/Button';

const QUICK_PROMPTS = [
  'Explain this concept simply',
  'Give me a real-world code example',
  'Common interview questions on this',
];

export function AiAssistantWidget() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I am your **MSR AI Study Assistant** powered by Gemini. Ask me to explain any concept, debug an idea, or give a hint.',
    },
  ]);

  // Extract lessonId if student is viewing a lesson
  const lessonMatch = pathname.match(/\/lessons\/([a-f0-9]{24})/i);
  const lessonId = lessonMatch ? lessonMatch[1] : null;

  const sendQuestion = async (questionText) => {
    const question = questionText.trim();
    if (!question || loading) return;
    setMessages((m) => [...m, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);
    try {
      const res = await api.post('/ai/assistant', { question, lessonId });
      setMessages((m) => [...m, { role: 'assistant', text: res.data.data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: 'Unable to reach AI assistant right now.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 lg:bottom-5 right-4 sm:right-5 z-40 print:hidden">
      {open ? (
        <div className="w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 bg-gradient-to-r from-blue-700 to-sky-500 text-white flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-2">
              <Bot className="w-4 h-4" /> AI Study Assistant {lessonId && '· Lesson Context'}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMessages([messages[0]])}
                aria-label="Clear chat"
                className="p-1 hover:bg-white/15 rounded-lg"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close AI Assistant" className="p-1 hover:bg-white/15 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="h-80 overflow-y-auto p-3.5 space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-2xl max-w-[90%] leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-auto bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                }`}
              >
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="mb-1.5 last:mb-0">{children}</p>,
                    code: ({ children }) => (
                      <code className="px-1 py-0.5 rounded bg-slate-900/10 dark:bg-slate-950/60 font-mono text-[11px]">
                        {children}
                      </code>
                    ),
                  }}
                >
                  {m.text}
                </ReactMarkdown>
              </div>
            ))}
            {loading && (
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 w-fit text-slate-500 animate-pulse">
                Thinking with Gemini...
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 text-[10px] font-semibold hover:bg-blue-100 flex items-center gap-1"
              >
                <Sparkles className="w-2.5 h-2.5" /> {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-2.5 border-t border-slate-100 dark:border-slate-800 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a study question..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button type="submit" size="sm" disabled={loading}>
              <Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI Study Assistant"
          className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-lg shadow-blue-700/30 flex items-center justify-center hover:scale-105 transition-transform"
        >
          <Bot className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
