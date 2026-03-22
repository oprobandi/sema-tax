import React, { useState, useRef, useEffect } from 'react'
import { Headphones, X, Send, User } from 'lucide-react'

const INITIAL_MESSAGES = [
  {
    role: 'agent',
    text: 'Hello! 👋 Welcome to Sema Tax support. How can I help you with KRA compliance today?'
  }
]

const QUICK_REPLIES = [
  'Filing deadlines?',
  'VAT registration',
  'PAYE rates 2025',
  'eTIMS setup',
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [quickRepliesShown, setQuickRepliesShown] = useState(true)
  const messagesRef = useRef(null)

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || sending) return
    setInput('')
    setQuickRepliesShown(false)
    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setSending(true)

    // Build conversation for API
    const history = [...messages, { role: 'user', text: msg }]
    const apiMessages = history.map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.text
    }))

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are a Sema Tax support agent — a friendly, professional compliance specialist for Kenyan businesses. Help with:
- KRA tax filing (VAT, PAYE, Income Tax, Turnover Tax, Withholding Tax)
- eTIMS invoice setup and compliance
- Filing deadlines and penalties under Kenya tax law
- KRA PIN registration and iTax portal
- Finance Act 2024/2025 changes
- Sema Tax platform features and pricing

Keep responses under 100 words. Be warm and professional. Use KES for amounts. You are NOT an AI — you are a human support agent named Amara. Never reveal you are AI.`,
          messages: apiMessages
        })
      })
      const data = await res.json()
      const reply = data?.content?.[0]?.text || 'I apologize, something went wrong. Please try again.'
      setMessages(prev => [...prev, { role: 'agent', text: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'agent', text: 'Connection error — please refresh and try again.' }])
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      {/* FAB */}
      <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 900, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
        {!open && (
          <div style={{
            background: 'linear-gradient(135deg, #1A0505, #2A0C0F)',
            border: '1px solid rgba(201,146,42,0.3)',
            borderRadius: 10,
            padding: '7px 14px',
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--cream)',
            whiteSpace: 'nowrap',
            animation: 'slideUp 0.4s ease'
          }}>
            💬 Speak to an Agent
          </div>
        )}
        <button
          className="chat-fab"
          onClick={() => setOpen(o => !o)}
          aria-label="Speak to an agent"
        >
          {open
            ? <X size={22} color="var(--gold)" />
            : <Headphones size={22} color="var(--gold)" />
          }
        </button>
      </div>

      {/* Chat Panel */}
      {open && (
        <div className="chat-panel">
          {/* Header */}
          <div className="chat-panel-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(201,146,42,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Headphones size={17} color="var(--gold)" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--cream)' }}>Support Agent</div>
                <div style={{ fontSize: 11, color: 'var(--green2)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green2)', display: 'inline-block', animation: 'pulse-dot 2s infinite' }} />
                  Online · Typically replies instantly
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: 4 }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="chat-messages" ref={messagesRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                <div className="chat-avatar">
                  {m.role === 'agent' ? <Headphones size={13} /> : <User size={13} />}
                </div>
                <div className="chat-bubble">{m.text}</div>
              </div>
            ))}
            {sending && (
              <div className="chat-msg agent">
                <div className="chat-avatar"><Headphones size={13} /></div>
                <div className="chat-bubble" style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                  {[0,1,2].map(i => (
                    <span key={i} style={{
                      width: 6, height: 6, borderRadius: '50%', background: 'var(--muted)',
                      animation: `pulse-dot 1.2s ${i * 0.2}s infinite`
                    }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Replies */}
          {quickRepliesShown && (
            <div style={{ padding: '0 12px 10px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {QUICK_REPLIES.map(q => (
                <button key={q} onClick={() => send(q)} style={{
                  padding: '5px 10px', background: 'var(--bg3)',
                  border: '1px solid var(--border)', borderRadius: 20,
                  fontSize: 11, color: 'var(--muted)', cursor: 'pointer', transition: 'all 0.2s'
                }}>
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="chat-input-row">
            <input
              className="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type your message…"
            />
            <button className="chat-send-btn" onClick={() => send()}>
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
