import { useState, useRef, useEffect } from 'react'
import { findAIResponse } from '../../data/aiKnowledgeBase.js'
import './FloatingAIChatbot.css'

// Helper to format inline markdown bolding, code, links
function parseInline(text) {
  const parts = []
  let remaining = text
  let key = 0
  const regex = /(\*\*(.*?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/
  while (remaining) {
    const match = remaining.match(regex)
    if (!match) {
      parts.push(remaining)
      break
    }
    const matchIndex = match.index
    if (matchIndex > 0) {
      parts.push(remaining.substring(0, matchIndex))
    }
    if (match[2]) {
      parts.push(<strong key={key++} style={{ fontWeight: 600 }}>{match[2]}</strong>)
    } else if (match[3]) {
      parts.push(<code key={key++} style={{ background: 'rgba(255,255,255,0.1)', padding: '1px 5px', borderRadius: 4, fontSize: 12 }}>{match[3]}</code>)
    } else if (match[4] && match[5]) {
      parts.push(<a key={key++} href={match[5]} target="_blank" rel="noreferrer" style={{ color: '#38bdf8', textDecoration: 'underline' }}>{match[4]}</a>)
    }
    remaining = remaining.substring(matchIndex + match[0].length)
  }
  return parts
}

function FormattedText({ text }) {
  if (!text) return null
  const lines = text.split('\n')
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {lines.map((line, idx) => {
        if (line.startsWith('### ')) {
          return <h4 key={idx} style={{ margin: '6px 0 3px', fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{line.replace('### ', '')}</h4>
        }
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <div key={idx} style={{ display: 'flex', gap: 6, margin: '2px 0', paddingLeft: 4 }}>
              <span style={{ color: '#38bdf8', flexShrink: 0 }}>•</span>
              <span style={{ flex: 1 }}>{parseInline(line.trim().slice(2))}</span>
            </div>
          )
        }
        if (/^\d+\.\s/.test(line.trim())) {
          const match = line.trim().match(/^(\d+)\.\s(.*)/)
          return (
            <div key={idx} style={{ display: 'flex', gap: 6, margin: '2px 0', paddingLeft: 2 }}>
              <span style={{ fontWeight: 600, color: '#38bdf8', flexShrink: 0 }}>{match[1]}.</span>
              <span style={{ flex: 1 }}>{parseInline(match[2])}</span>
            </div>
          )
        }
        if (!line.trim()) {
          return <div key={idx} style={{ height: 4 }} />
        }
        return <div key={idx} style={{ margin: '1px 0' }}>{parseInline(line)}</div>
      })}
    </div>
  )
}

export default function FloatingAIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Student')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hello! I am the **RUET Career HUB AI Advisor**. 
I can help students with career roadmaps & study abroad, faculty with research guidance, and alumni with mentorship.
Select a role or ask me anything below!`
    }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const chatEndRef = useRef(null)

  // Suggested Prompts by role
  const SUGGESTED_PROMPTS = {
    Student: [
      'How to prepare for DAAD / Germany higher studies?',
      'Roadmap for Embedded Systems & Firmware roles',
      'How to get RA/TA funding in the USA?',
      'Telecom & 5G/6G engineering career advice',
      'Checklist for an ATS-friendly engineering CV'
    ],
    Faculty: [
      'Guidelines for undergraduate research mentorship',
      'How to post research opportunities on Career HUB?',
      'Tips for evaluating student recommendation requests'
    ],
    Alumni: [
      'How can I mentor RUET students on CVs & interviews?',
      'How to post job openings and referrals for juniors?',
      'Transitioning from RUET to global tech careers'
    ]
  }

  // Scroll to top watcher
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Global event listener to open chat from any in-page button
  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true)
    window.addEventListener('open-ai-chat', handleOpenChat)
    window.openAIChat = () => setIsOpen(true)
    return () => {
      window.removeEventListener('open-ai-chat', handleOpenChat)
      delete window.openAIChat
    }
  }, [])

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, typing, isOpen])

  const handleSend = (textToSend) => {
    const query = textToSend || input
    if (!query.trim()) return

    const userMsg = { sender: 'user', text: query }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    // Ultra-fast instant response (40ms) so students never wait
    const replyText = findAIResponse(query, activeCategory)
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: replyText }])
      setTyping(false)
    }, 40)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const clearChat = () => {
    setMessages([
      {
        sender: 'bot',
        text: `Chat reset. Ask me any question for **${activeCategory}s** or select a quick topic below!`
      }
    ])
  }

  return (
    <div className="floating-ai-chatbot-root">
      {/* 1. Circular Scroll-to-top Button (from Screenshot 1) */}
      <button
        type="button"
        className={`floating-scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        title="Scroll to top"
        aria-label="Scroll to top"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* 2. Floating Chat Window (Popup from Screenshot 2) */}
      {isOpen && (
        <div className="floating-chat-window" role="dialog" aria-label="RUET AI Advisor">
          {/* Header */}
          <div className="floating-chat-header">
            <div className="floating-chat-header-info">
              <div className="floating-chat-title-row">
                <span className="floating-chat-status-dot" />
                <span className="floating-chat-title">RUET AI Advisor</span>
              </div>
              <span className="floating-chat-subtitle">Typically replies in a few minutes · Online</span>
            </div>
            <div className="floating-chat-header-actions">
              <button
                type="button"
                className="floating-chat-icon-btn"
                onClick={clearChat}
                title="Reset conversation"
              >
                ↺
              </button>
              <button
                type="button"
                className="floating-chat-icon-btn"
                onClick={() => setIsOpen(false)}
                title="Close chat"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Role Pills */}
          <div className="floating-chat-roles">
            {['Student', 'Faculty', 'Alumni'].map((role) => (
              <button
                key={role}
                type="button"
                className={`floating-role-chip ${activeCategory === role ? 'active' : ''}`}
                onClick={() => setActiveCategory(role)}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div className="floating-chat-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`floating-msg ${m.sender}`}>
                <div className="floating-msg-avatar">
                  {m.sender === 'bot' ? '🤖' : '👤'}
                </div>
                <div className="floating-msg-bubble">
                  {m.sender === 'bot' ? (
                    <FormattedText text={m.text} />
                  ) : (
                    <span>{m.text}</span>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="floating-msg bot">
                <div className="floating-msg-avatar">🤖</div>
                <div className="floating-msg-bubble">
                  <div className="floating-typing-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            {/* Suggested guideline prompt pills */}
            <div style={{ marginTop: 8 }}>
              <small style={{ color: 'var(--text-faint, #94a3b8)', fontSize: 11, fontWeight: 600 }}>
                💡 Suggested topics for {activeCategory}s:
              </small>
              <div className="floating-prompt-chips">
                {(SUGGESTED_PROMPTS[activeCategory] || []).map((prompt, i) => (
                  <button
                    key={i}
                    type="button"
                    className="floating-prompt-btn"
                    onClick={() => handleSend(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div ref={chatEndRef} />
          </div>

          {/* Footer Input Bar (matching Screenshot 2) */}
          <div className="floating-chat-footer">
            <div className="floating-input-box">
              <input
                type="text"
                className="floating-chat-input"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                type="button"
                className="floating-input-tool-btn"
                title="Attach CV or document for review"
                onClick={() => handleSend('How can I get my CV reviewed for ATS optimization?')}
              >
                📎
              </button>
              <button
                type="button"
                className="floating-input-tool-btn"
                title="Insert emoji"
                onClick={() => setInput((prev) => prev + ' 😊')}
              >
                😊
              </button>
              <button
                type="button"
                className="floating-send-btn"
                onClick={() => handleSend()}
                disabled={!input.trim()}
                title="Send message"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Bottom Launcher Bar (Caption Pill + Blue Circular Action Button) */}
      <div className="floating-launcher-row">
        {/* Caption Pill: " Need guideline?" (visible when closed) */}
        {!isOpen && (
          <div
            className="floating-caption-pill"
            onClick={() => setIsOpen(true)}
            role="button"
            tabIndex={0}
            title="Open RUET AI Advisor"
          >
            <span className="pill-dot" />
            <span className="pill-text"> Need guideline?</span>
          </div>
        )}

        {/* Circular Action Button: Chat Bubble when closed, '✕' when open */}
        <button
          type="button"
          className={`floating-action-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close AI chat' : 'Open AI chat'}
          title={isOpen ? 'Close AI chat' : 'Need guideline? Ask AI Advisor'}
        >
          {isOpen ? (
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M12 3c-5.5 0-10 3.8-10 8.5 0 2.7 1.5 5.1 3.9 6.6-.2 1.4-1 2.9-2.1 3.8 2.2.1 4.5-.6 6.1-1.7.7.2 1.4.3 2.1.3 5.5 0 10-3.8 10-8.5S17.5 3 12 3z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
