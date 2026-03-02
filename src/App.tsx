import { Bot, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useGoblinStore } from '../ui/hooks/useGoblinStore';

const modes = [
  { key: 'default', label: 'Normal' },
  { key: 'expert', label: 'Expert Mode' },
  { key: 'political', label: 'Political Analyst' },
  { key: 'best_friend', label: 'Best Friend' }
] as const;

export function App() {
  const { user, messages, loading, login, sendMessage, mode, setMode, darkMode, toggleDark } = useGoblinStore();
  const [input, setInput] = useState('');

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold mb-2">Goblin AI</h1>
          <p className="text-slate-300 mb-4">سجل دخول محلي وابدأ الدردشة مع جوبلن.</p>
          <button onClick={() => login('Guest')} className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-3 rounded-xl">
            دخول كضيف
          </button>
        </div>
      </main>
    );
  }

  const latestCode = [...messages].reverse().find((m) => m.codeBlock)?.codeBlock;

  return (
    <main className={`${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'} min-h-screen transition-colors`}>
      <header className="border-b border-slate-700/40 p-4 flex justify-between items-center">
        <div className="flex gap-2 items-center"><Bot /> <strong>جوبلن</strong> <span className="text-sm opacity-80">Lvl {user.level} • XP {user.xp}</span></div>
        <button onClick={toggleDark} className="p-2 rounded-lg border border-slate-600">{darkMode ? <Sun size={16} /> : <Moon size={16} />}</button>
      </header>
      <section className="grid md:grid-cols-2 h-[calc(100vh-70px)]">
        <div className="p-4 flex flex-col border-l border-slate-700/30">
          <div className="flex gap-2 mb-3 flex-wrap">
            {modes.map((m) => (
              <button key={m.key} onClick={() => setMode(m.key)} className={`px-3 py-1 rounded-full text-sm ${mode === m.key ? 'bg-emerald-500 text-black' : 'bg-slate-800 text-slate-300'}`}>
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-auto space-y-3">
            {messages.map((msg) => (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`p-3 rounded-xl ${msg.role === 'assistant' ? 'bg-slate-800' : 'bg-emerald-900/30'}`}>
                <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
              </motion.div>
            ))}
            {loading && <div className="animate-pulse bg-slate-700 h-20 rounded-xl" />}
          </div>
          <div className="mt-3 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 rounded-xl bg-slate-800 px-3 py-2" placeholder="قول لجوبلن أي حاجة..." />
            <button
              onClick={() => {
                if (!input.trim()) return;
                sendMessage(input);
                setInput('');
              }}
              className="bg-emerald-500 text-black rounded-xl px-4"
            >
              إرسال
            </button>
          </div>
        </div>
        <div className="p-4">
          <h2 className="font-semibold mb-2">Code / Preview Panel</h2>
          <AnimatePresence mode="wait">
            {loading || !latestCode ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full min-h-80 flex items-center justify-center rounded-2xl border border-dashed border-slate-600">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p>{loading ? 'جاري توليد الكود...' : 'لما جوبلن يولد كود، هيظهر هنا 👇'}</p>
                </div>
              </motion.div>
            ) : (
              <motion.pre key="code" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full min-h-80 overflow-auto rounded-2xl bg-slate-900 p-4 text-xs">
                {latestCode}
              </motion.pre>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
