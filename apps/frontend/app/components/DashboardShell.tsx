'use client';
import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

const NAV_ITEMS = [
  { icon: '🏠', label: 'Dashboard', sub: 'डैशबोर्ड', href: '#' },
  { icon: '👥', label: 'Customers', sub: 'ग्राहक', href: '#customers' },
  { icon: '🎯', label: 'Leads', sub: 'लीड्स', href: '#leads' },
  { icon: '✅', label: 'Follow-ups', sub: 'काम', href: '#tasks' },
  { icon: '🧾', label: 'Invoices', sub: 'बिल', href: '#invoices' },
  { icon: '💰', label: 'Payments', sub: 'भुगतान', href: '#payments' },
  { icon: '📊', label: 'Expenses', sub: 'खर्च', href: '#expenses' },
  { icon: '📈', label: 'Reports', sub: 'रिपोर्ट', href: '#reports' },
  { icon: '⚙️', label: 'Settings', sub: 'सेटिंग्स', href: '#settings' },
];

const KPIS = [
  { label: 'Total Due', sub: 'कुल बाकी राशि', value: '₹2,45,000', color: '#f87171', icon: '💸' },
  { label: "Today's Collection", sub: 'आज का कलेक्शन', value: '₹18,500', color: '#4ade80', icon: '💵' },
  { label: 'Active Customers', sub: 'सक्रिय ग्राहक', value: '142', color: '#7c6af7', icon: '👥' },
  { label: "Today's Follow-ups", sub: 'आज के फॉलो-अप', value: '7', color: '#facc15', icon: '🔔' },
];

const SAMPLE_TASKS = [
  { id: 1, title: 'Gupta Store ko reminder call', time: '10:00 AM', done: false },
  { id: 2, title: 'Sharma Traders ka invoice bhejo', time: '11:30 AM', done: false },
  { id: 3, title: 'Mehta Medical ka demo', time: '2:00 PM', done: true },
  { id: 4, title: 'New lead WhatsApp reply', time: '4:00 PM', done: false },
];

const PIPELINE_STAGES = [
  { label: 'New', sub: 'नया', color: '#7c6af7', count: 5 },
  { label: 'Contacted', sub: 'सम्पर्क', color: '#fb923c', count: 3 },
  { label: 'Negotiation', sub: 'बातचीत', color: '#facc15', count: 2 },
  { label: 'Won', sub: 'जीता', color: '#4ade80', count: 8 },
  { label: 'Lost', sub: 'खोया', color: '#f87171', count: 1 },
];

export default function DashboardShell() {
  const [tasks, setTasks] = useState(SAMPLE_TASKS);
  const [voiceInput, setVoiceInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'agent'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const today = new Date().toLocaleDateString('hi-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const toggleTask = (id: number) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const sendToAgent = async (query: string, endpoint = '/voice-agent') => {
    if (!query.trim()) return;
    setChatHistory(prev => [...prev, { role: 'user', text: query }]);
    setVoiceInput('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: 'agent', text: data.reply || 'Kuch samajh nahi aaya.' }]);
    } catch {
      setChatHistory(prev => [...prev, { role: 'agent', text: 'Backend se connection nahi hua. Server check karein.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100dvh', background: 'var(--bg)', position: 'relative' }}>

      {/* SIDEBAR */}
      <aside style={{
        width: 240, minHeight: '100dvh', background: 'var(--surface)',
        borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
        padding: '24px 0', position: 'sticky', top: 0, flexShrink: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c6af7, #fb923c)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 800, color: '#fff',
            }}>स</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>Sudarshan CRM</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>Hindi MSME CRM</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV_ITEMS.map((item, i) => (
            <a key={i} href={item.href} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 'var(--radius-sm)',
              background: i === 0 ? 'rgba(124,106,247,0.15)' : 'transparent',
              border: i === 0 ? '1px solid rgba(124,106,247,0.3)' : '1px solid transparent',
              textDecoration: 'none', transition: 'all 0.2s',
            }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: i === 0 ? '#a598fa' : 'var(--text)' }}>{item.label}</div>
                <div style={{ fontSize: 10, color: 'var(--muted)' }}>{item.sub}</div>
              </div>
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--faint)' }}>
          Sudarshan AI Labs Pvt. Ltd.<br />Lucknow, UP
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>

        {/* TOPBAR */}
        <header style={{
          padding: '16px 28px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--surface)', position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)' }}>Namaste, Sheevum ji 👋</h1>
            <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Aaj ka din: {today}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{
              padding: '8px 16px', borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #7c6af7, #a598fa)',
              border: 'none', color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer',
            }}>+ Naya Bill / Lead</button>
          </div>
        </header>

        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* KPI CARDS */}
          <section>
            <h2 style={{ fontSize: 14, fontWeight: 600, color: 'var(--muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Aaj ka Overview — आज का अवलोकन</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {KPIS.map((kpi, i) => (
                <div key={i} style={{
                  background: 'var(--surface2)', borderRadius: 'var(--radius)',
                  padding: '20px 20px', border: `1px solid ${kpi.color}30`,
                  boxShadow: `0 0 20px ${kpi.color}15`,
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{kpi.icon}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginTop: 4 }}>{kpi.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{kpi.sub}</div>
                </div>
              ))}
            </div>
          </section>

          {/* PIPELINE + TASKS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>

            {/* PIPELINE */}
            <section style={{ background: 'var(--surface2)', borderRadius: 'var(--radius)', padding: 20, border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>Leads Pipeline — लीड पाइपलाइन 🎯</h2>
              <div style={{ display: 'flex', gap: 10, overflowX: 'auto' }}>
                {PIPELINE_STAGES.map((stage, i) => (
                  <div key={i} style={{ flex: '0 0 130px' }}>
                    <div style={{
                      padding: '8px 12px', borderRadius: 'var(--radius-sm)',
                      background: `${stage.color}20`, border: `1px solid ${stage.color}50`,
                      marginBottom: 8,
                    }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: stage.color }}>{stage.label}</div>
                      <div style={{ fontSize: 10, color: 'var(--muted)' }}>{stage.sub}</div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: stage.color, marginTop: 4 }}>{stage.count}</div>
                    </div>
                    {/* placeholder cards */}
                    {[...Array(Math.min(stage.count, 2))].map((_, j) => (
                      <div key={j} style={{
                        height: 40, borderRadius: 'var(--radius-sm)',
                        background: 'var(--surface)', marginBottom: 6,
                        border: '1px solid var(--border)',
                        padding: '6px 10px', fontSize: 10, color: 'var(--muted)',
                      }}>Lead #{(i + 1) * 10 + j + 1}</div>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* TASKS */}
            <section style={{ background: 'var(--surface2)', borderRadius: 'var(--radius)', padding: 20, border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 14 }}>Aaj ke Kaam ✅ <span style={{ color: 'var(--muted)', fontWeight: 400 }}>Today&apos;s Tasks</span></h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tasks.map(task => (
                  <div key={task.id} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 'var(--radius-sm)',
                    background: task.done ? 'rgba(74,222,128,0.05)' : 'var(--surface)',
                    border: `1px solid ${task.done ? 'rgba(74,222,128,0.2)' : 'var(--border)'}`,
                    opacity: task.done ? 0.6 : 1,
                  }}>
                    <button onClick={() => toggleTask(task.id)} style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: `2px solid ${task.done ? '#4ade80' : 'var(--faint)'}`,
                      background: task.done ? '#4ade80' : 'transparent',
                      flexShrink: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#000',
                    }}>{task.done ? '✓' : ''}</button>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: 'var(--text)', textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{task.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* VOICE PANEL */}
          <section style={{
            background: 'linear-gradient(135deg, #1a1530 0%, #1e1a35 50%, #16161f 100%)',
            borderRadius: 'var(--radius)', padding: 24,
            border: '1px solid rgba(124,106,247,0.3)',
            boxShadow: '0 0 40px rgba(124,106,247,0.1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c6af7, #fb923c)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>🎙️</div>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>Hindi Voice Panel — हिंदी वॉइस एजेंट</h2>
                <p style={{ fontSize: 12, color: 'var(--muted)' }}>Awaaz ya text se CRM control karein | Powered by Sudarshan AI + OpenAI</p>
              </div>
            </div>

            {/* Quick prompts */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16, marginTop: 12 }}>
              {['Gupta Store ka balance?', 'Aaj ke tasks dikhao', 'Naya customer jodo', 'Overdue invoices?'].map((q, i) => (
                <button key={i} onClick={() => sendToAgent(q)} style={{
                  padding: '5px 12px', borderRadius: 'var(--radius-full, 999px)',
                  background: 'rgba(124,106,247,0.15)', border: '1px solid rgba(124,106,247,0.3)',
                  color: '#a598fa', fontSize: 12, cursor: 'pointer',
                }}>{q}</button>
              ))}
            </div>

            {/* Chat history */}
            {chatHistory.length > 0 && (
              <div style={{
                background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-sm)',
                padding: 16, marginBottom: 16, maxHeight: 200, overflowY: 'auto',
                display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                {chatHistory.map((msg, i) => (
                  <div key={i} style={{
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '80%',
                  }}>
                    <div style={{
                      padding: '8px 14px', borderRadius: 12,
                      background: msg.role === 'user' ? 'rgba(124,106,247,0.8)' : 'rgba(255,255,255,0.08)',
                      color: '#fff', fontSize: 13, lineHeight: 1.5,
                    }}>{msg.text}</div>
                    <div style={{ fontSize: 10, color: 'var(--faint)', marginTop: 3, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                      {msg.role === 'user' ? 'Aap' : '🤖 Sudarshan AI'}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div style={{ alignSelf: 'flex-start', padding: '8px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.08)', fontSize: 13, color: 'var(--muted)' }}>
                    Soch raha hoon... ⏳
                  </div>
                )}
              </div>
            )}

            {/* Input bar */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => alert('🎙️ Browser mic integration:\n\nconst recognition = new webkitSpeechRecognition();\nrecognition.lang = "hi-IN";\nrecognition.start();\n\nYeh feature production build mein active hoga.')}
                style={{
                  width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #7c6af7, #fb923c)',
                  border: 'none', cursor: 'pointer', fontSize: 18,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
                title="Mic se boliye (Hindi mein)"
              >🎤</button>
              <input
                type="text"
                value={voiceInput}
                onChange={e => setVoiceInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') sendToAgent(voiceInput); }}
                placeholder="Hindi/Hinglish mein poochiye... jaise: Sharma ka invoice kab bana?"
                style={{
                  flex: 1, padding: '10px 16px', borderRadius: 'var(--radius-sm)',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(124,106,247,0.3)',
                  color: 'var(--text)', fontSize: 13, outline: 'none',
                }}
              />
              <button
                onClick={() => sendToAgent(voiceInput)}
                disabled={loading || !voiceInput.trim()}
                style={{
                  padding: '10px 18px', borderRadius: 'var(--radius-sm)',
                  background: voiceInput.trim() ? '#7c6af7' : 'rgba(124,106,247,0.3)',
                  border: 'none', color: '#fff', fontWeight: 600, fontSize: 13,
                  cursor: voiceInput.trim() ? 'pointer' : 'not-allowed',
                }}
              >{loading ? '...' : 'Bhejo'}</button>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
