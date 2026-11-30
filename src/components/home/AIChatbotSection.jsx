import { useState, useRef, useEffect } from 'react'
import Button from '../ui/Button.jsx'

// Comprehensive knowledge base tailored for RUET students, faculty, and alumni
const KNOWLEDGE_BASE = [
  // --- STUDENTS: Higher Studies & Study Abroad ---
  {
    keywords: ['daad', 'germany', 'higher study germany', 'german', 'masters in germany'],
    category: 'Student',
    title: 'Higher Studies in Germany (DAAD & Public Universities)',
    response: `### 🇩🇪 Guideline for Higher Studies in Germany (RUET Students)
1. **Tuition-Free Education:** Most public universities in Germany (TU9, etc.) charge zero tuition fees for both EU and non-EU students (only a nominal semester fee of €250–€350).
2. **Requirements:**
   - **CGPA:** Aim for 3.20+ (German grade equivalent 2.5 or better).
   - **Language:** IELTS 6.5–7.0 (for English-taught programs). German A1/A2 is helpful for daily life.
   - **Curriculum Match:** German universities strictly evaluate module/credit matching with your RUET syllabus.
3. **Key Scholarships:**
   - **DAAD Scholarship:** Covers living expenses (€934/month), health insurance, and travel allowance.
   - **Erasmus+:** Exchange and master funding options.
4. **Timeline & Process:**
   - **Winter Semester (starts Oct):** Applications open Dec–March / July 15 deadline.
   - **Block Account:** Required for visa (~€11,208/year via Expatrio/Fintiba).
   - Check programs on [daad.de/en](https://www.daad.de/en/) or the **Study Abroad** section on this platform!`
  },
  {
    keywords: ['usa', 'gre', 'phd in usa', 'ra', 'ta', 'masters in usa', 'america'],
    category: 'Student',
    title: 'Higher Studies in USA (Graduate Assistantships RA/TA)',
    response: `### 🇺🇸 US Graduate Studies (Direct PhD & MS with Funding)
1. **Full Funding via Assistantships:**
   - **Graduate Research Assistantship (GRA):** Work on a professor's funded project.
   - **Graduate Teaching Assistantship (GTA):** Assist in undergraduate lab grading/lecturing. Both usually provide **100% tuition waiver + monthly stipend ($1,800–$2,800)**.
2. **Key Preparation Timeline (Senior Year / 7th & 8th Semester):**
   - **Tests:** GRE (General test; target Quant 162+) and TOEFL (target 90+) or IELTS (target 7.0+).
   - **Cold Emailing (Aug–Nov):** Reach out to prospective professors whose research matches your undergraduate thesis or projects. Keep emails concise (under 250 words) with your CV and 2-sentence thesis summary.
   - **Application Deadlines:** Dec 1 – Jan 15 for Fall admission.
3. **Key Documents:** Statement of Purpose (SOP), 3 Letters of Recommendation (from RUET faculty), and official transcripts.`
  },
  {
    keywords: ['erasmus', 'europe', 'scholarship', 'chevening', 'mext', 'japan'],
    category: 'Student',
    title: 'International Prestigious Scholarships (Erasmus, MEXT, Chevening)',
    response: `### 🌍 Global Funded Scholarships
- **Erasmus Mundus (EU):** Full funding covering tuition, travel (€3,000/yr), and €1,000/month stipend across 2–3 European countries. Application window: Oct–Jan. No professor contact needed!
- **MEXT (Japan):** Embassy and University tracks. 100% tuition covered + ¥144,000/month stipend. Japanese tech labs (Tokyo Tech, Kyoto, Tohoku) actively recruit ETE, CSE, and EEE grads.
- **Chevening (UK):** UK government global scholarship for 1-year master's degrees with 2 years of work experience.`
  },

  // --- STUDENTS: Career Roadmaps & Tech Skills ---
  {
    keywords: ['embedded', 'iot', 'firmware', 'microcontroller', 'arm', 'rtos', 'stm32'],
    category: 'Student',
    title: 'Embedded Systems & Firmware Engineering Roadmap',
    response: `### ⚡ Embedded Systems & Firmware Roadmap (for ETE/EEE/CSE)
1. **Core Programming:**
   - **Embedded C:** Bitwise operations, volatile keyword, pointers, memory mapping, interrupt service routines (ISR).
   - **C++ for Embedded:** Object-oriented patterns for hardware abstraction.
2. **Microcontroller Architecture:**
   - ARM Cortex-M (STM32, NXP) and ESP32.
   - Communication protocols: **UART, SPI, I2C, CAN, USB**.
   - Bare-metal register programming and HAL/LL drivers.
3. **Real-Time Operating Systems (RTOS):**
   - FreeRTOS: Tasks, queues, semaphores, mutexes, event groups, and priority inversion.
4. **Hardware & Tools:**
   - Oscilloscope, Logic Analyzer, Multimeter.
   - Schematic & PCB design: KiCad or Altium Designer.
5. **Industry Advice in BD:** Companies like Ulkasemi, Neural Semiconductor, TigerIT, and automotive/loT startups look for demonstrable hardware projects with clean GitHub code.`
  },
  {
    keywords: ['telecom', 'rf', 'antenna', '5g', '6g', 'microwave', 'wireless'],
    category: 'Student',
    title: 'Telecom & RF Engineering Roadmap',
    response: `### 📡 Telecommunication & RF Engineering Roadmap
1. **Electromagnetic Theory & RF Fundamentals:**
   - Wave propagation, transmission lines, Smith Chart, S-parameters, impedance matching.
2. **Simulation Tools:**
   - **CST Studio Suite & ANSYS HFSS:** Microstrip patch antennas, MIMO antenna arrays, metamaterials, and filters.
   - **MATLAB:** 5G Toolbox, digital signal modulation (QAM, OFDM), channel estimation.
3. **Cellular & Modern Networks:**
   - 4G LTE, 5G NR architecture, Open-RAN (O-RAN), massive MIMO, beamforming.
4. **Careers:**
   - Mobile Operators: Grameenphone, Robi, Banglalink, Teletalk.
   - Vendors: Huawei, Ericsson, ZTE.
   - Global Research: High demand for PhD candidates in wireless THz and 6G communication.`
  },
  {
    keywords: ['software', 'web', 'mern', 'fullstack', 'react', 'dsa', 'leetcode'],
    category: 'Student',
    title: 'Software Engineering & Full-Stack Roadmap',
    response: `### 💻 Software Engineering Roadmap
1. **Data Structures & Algorithms (DSA):**
   - Solve 150+ LeetCode problems (Arrays, Two Pointers, Trees, Graphs, DP).
2. **Modern Stack:**
   - **Frontend:** React, TypeScript, Next.js, Tailwind CSS.
   - **Backend:** Node.js/Express, Python (FastAPI), or Go.
   - **Databases:** PostgreSQL, MongoDB, Redis caching.
3. **System Design & DevOps:**
   - RESTful APIs, Docker containerization, CI/CD, AWS or GCP basics.
4. **Portfolio Checklist:**
   - 2 full-stack deployed projects with live demo and clean GitHub README.`
  },
  {
    keywords: ['cv', 'resume', 'ats', 'interview'],
    category: 'Student',
    title: 'CV & Resume Writing Tips for Engineers',
    response: `### 📄 High-Impact Technical Resume Checklist
1. **Length:** Exactly 1 page for undergraduate students and fresh graduates.
2. **Structure:**
   - Header (Name, Phone, Email, LinkedIn, GitHub, Portfolio).
   - Education (RUET, Degree, Department, CGPA if ≥ 3.0, expected graduation year).
   - Technical Skills (Languages, Frameworks, Tools, Hardware/Simulation).
   - Projects (3 key projects with title, tech stack, bullet points explaining what you built and the impact).
   - Research/Publications (IEEE formatted papers if any).
3. **Bullet Formula:** Start with strong action verbs: *"Designed...", "Implemented...", "Optimized...", "Built..."*.`
  },

  // --- FACULTY: Research & Guidance ---
  {
    keywords: ['faculty', 'research grant', 'funding', 'proposal', 'student research', 'supervision'],
    category: 'Faculty',
    title: 'Faculty Research Project & Student Guidance',
    response: `### 👨‍🏫 Guidelines for Faculty Members
1. **Undergraduate Research Mentoring:**
   - Assign defined scope projects (e.g. 6-8 months) with specific simulation or experimental targets.
   - Encourage students to submit to IEEE flagship conferences (ICCIT, TENSYMP, WIECON-ECE).
2. **Posting Research Opportunities on RUET Career HUB:**
   - Navigate to your **Faculty Dashboard → Research Opportunity**.
   - Specify required prerequisites (e.g., MATLAB, C++, CST Studio, GPA threshold).
3. **Recommendation Letters (LOR):**
   - Highlight student's independent problem-solving skills, academic standing in class, and project contributions.`
  },

  // --- ALUMNI: Mentoring & Hiring ---
  {
    keywords: ['alumni', 'mentor', 'mentoring', 'give back', 'hire', 'job post'],
    category: 'Alumni',
    title: 'Alumni Mentorship & Recruitment Guidelines',
    response: `### 💼 Guidelines for RUET Alumni
1. **Becoming a Mentor:**
   - Turn on **Available as mentor** in your **Alumni Dashboard → Mentorship**.
   - Specify your preferred guidance areas (Mock Technical Interviews, CV Review, Abroad SOP Advice).
2. **Posting Job & Internship Openings:**
   - Post directly through **Alumni Dashboard → Postings** or **Job Position**.
   - Your openings will appear on the public **Jobs** board for RUET students.
3. **Conducting Sessions:**
   - Connect with juniors via Google Meet or platform direct messaging to guide them into industry roles.`
  }
]

// Fallback search algorithm
function findAIResponse(query, activeCategory) {
  const q = query.toLowerCase().trim()
  if (!q) return null

  // 1. Direct match on keywords
  let bestMatch = null
  let maxScore = 0

  for (const item of KNOWLEDGE_BASE) {
    let score = 0
    if (activeCategory && item.category === activeCategory) score += 2

    for (const kw of item.keywords) {
      if (q.includes(kw)) score += 5
      else {
        const words = kw.split(' ')
        for (const w of words) {
          if (w.length > 3 && q.includes(w)) score += 1
        }
      }
    }

    if (score > maxScore) {
      maxScore = score
      bestMatch = item
    }
  }

  if (bestMatch && maxScore >= 3) {
    return bestMatch.response
  }

  // Fallback intelligent general assistant
  return `### 🤖 RUET Career HUB AI Advisor
Thank you for your question regarding **"${query}"**!

Here is tailored guidance for RUETians:
- **For Students:**
  - Check the **Career Paths** (`/careers`) and **Roadmaps** (`/roadmaps`) section for step-by-step milestones.
  - Explore the **Find people** (`/people`) directory to connect with RUET faculty and alumni researchers.
  - Review live scholarship windows on the **Study Abroad** (`/study-abroad`) page.
- **For Faculty:**
  - Share project opportunities and departmental notices from your **Faculty Dashboard**.
- **For Alumni:**
  - Offer guidance or review junior resumes through the **Mentors** (`/mentors`) portal.

💡 *Tip: Try asking about specific topics like **"DAAD Germany"**, **"Embedded Systems roadmap"**, **"US RA/TA funding"**, **"CV writing tips"**, or **"Telecom 5G careers"**!*`
}

// Inline formatting for AI responses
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
          return <h4 key={idx} style={{ margin: '8px 0 4px', fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{line.replace('### ', '')}</h4>
        }
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <div key={idx} style={{ display: 'flex', gap: 6, margin: '2px 0', paddingLeft: 6 }}>
              <span style={{ color: 'var(--accent)', flexShrink: 0 }}>•</span>
              <span style={{ flex: 1 }}>{parseInline(line.trim().slice(2))}</span>
            </div>
          )
        }
        if (/^\d+\.\s/.test(line.trim())) {
          const match = line.trim().match(/^(\d+)\.\s(.*)/)
          return (
            <div key={idx} style={{ display: 'flex', gap: 6, margin: '3px 0', paddingLeft: 4 }}>
              <span style={{ fontWeight: 600, color: 'var(--accent)', flexShrink: 0 }}>{match[1]}.</span>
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

export default function AIChatbotSection() {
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

  const handleSend = (textToSend) => {
    const query = textToSend || input
    if (!query.trim()) return

    const userMsg = { sender: 'user', text: query }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const replyText = findAIResponse(query, activeCategory)
      setMessages((prev) => [...prev, { sender: 'bot', text: replyText }])
      setTyping(false)
    }, 600)
  }

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const clearChat = () => {
    setMessages([
      {
        sender: 'bot',
        text: `Chat cleared. Ask me any question for **${activeCategory}s** or select a quick topic below!`
      }
    ])
  }

  return (
    <section className="section ai-chatbot-section" id="ai-advisor" style={{ background: 'linear-gradient(180deg, var(--bg) 0%, rgba(17,24,39,0.85) 100%)' }}>
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: 'center', marginBottom: 28 }}>
          <div className="sec-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, margin: '0 auto 12px' }}>
            <span>✨</span> AI Career & Academic Advisor
          </div>
          <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 36px)', margin: '0 0 10px' }}>
            Intelligent Guidance for Every RUETian
          </h2>
          <p className="sec-desc" style={{ maxWidth: 640, margin: '0 auto' }}>
            Tailored roadmaps for students, research mentorship tools for faculty, and collaborative networking for alumni.
          </p>
        </div>

        {/* ROLE SELECTOR BUTTONS */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
          {[
            { id: 'Student', label: '🎓 For Students', desc: 'Careers, Study Abroad & CV' },
            { id: 'Faculty', label: '👨‍🏫 For Faculty', desc: 'Research & Mentorship' },
            { id: 'Alumni', label: '💼 For Alumni', desc: 'Hiring & Mentoring' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id)
                setMessages((prev) => [
                  ...prev,
                  {
                    sender: 'bot',
                    text: `Switched to **${cat.label}** mode. How can I assist you with ${cat.desc.toLowerCase()}?`
                  }
                ])
              }}
              className={`btn ${activeCategory === cat.id ? 'btn-primary' : 'btn-ghost'}`}
              style={{
                borderRadius: 'var(--radius)',
                padding: '9px 18px',
                fontSize: 13.5,
                fontWeight: 600,
                border: activeCategory === cat.id ? 'none' : '1px solid var(--line)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* CHAT CONTAINER */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
            background: 'var(--panel)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            overflow: 'hidden',
          }}
        >
          {/* LEFT: QUICK TOPICS & GUIDELINES */}
          <div style={{ padding: 24, borderRight: '1px solid var(--line)', background: 'rgba(0,0,0,0.15)' }}>
            <h4 style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--text-mute)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              ⚡ Quick Suggestions ({activeCategory})
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SUGGESTED_PROMPTS[activeCategory].map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  style={{
                    textAlign: 'left',
                    background: 'var(--panel-2)',
                    border: '1px solid var(--line)',
                    borderRadius: 'var(--radius)',
                    padding: '10px 14px',
                    color: 'var(--text)',
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)'
                    e.currentTarget.style.background = 'rgba(59,130,246,0.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--line)'
                    e.currentTarget.style.background = 'var(--panel-2)'
                  }}
                >
                  <span style={{ color: 'var(--accent)' }}>💬</span>
                  <span style={{ flex: 1 }}>{prompt}</span>
                  <span style={{ opacity: 0.6 }}>→</span>
                </button>
              ))}
            </div>

            <div style={{ marginTop: 24, padding: 14, background: 'rgba(45,212,191,0.08)', border: '1px solid var(--teal-dim)', borderRadius: 'var(--radius)' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 16 }}>💡</span>
                <b style={{ fontSize: 13, color: 'var(--teal)' }}>Pro-tip for {activeCategory}s</b>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--text-mute)', lineHeight: 1.5 }}>
                {activeCategory === 'Student' && 'You can ask specific questions like "How to contact German professors" or "Embedded engineer skills gap" to get tailored roadmaps.'}
                {activeCategory === 'Faculty' && 'Use this advisor to formulate research project descriptions and outline clear expectations for undergraduate research students.'}
                {activeCategory === 'Alumni' && 'Your guidance helps juniors bridge the gap between academic theory and real-world engineering practices. Thank you for giving back!'}
              </p>
            </div>
          </div>

          {/* RIGHT: LIVE INTERACTIVE CHAT CONSOLE */}
          <div style={{ display: 'flex', flexDirection: 'column', height: 480, background: 'var(--panel)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', borderBottom: '1px solid var(--line)', background: 'rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>RUET AI Advisor</span>
                <span style={{ fontSize: 11, padding: '2px 6px', background: 'var(--panel-2)', borderRadius: 4, color: 'var(--text-faint)' }}>Online</span>
              </div>
              <button
                onClick={clearChat}
                style={{ background: 'none', border: 'none', color: 'var(--text-faint)', fontSize: 12, cursor: 'pointer' }}
                title="Clear chat messages"
              >
                Reset
              </button>
            </div>

            {/* MESSAGES LIST */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '100%',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      flexDirection: m.sender === 'user' ? 'row-reverse' : 'row',
                      maxWidth: '85%',
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: m.sender === 'user' ? 'var(--accent)' : 'var(--panel-2)',
                        border: '1px solid var(--line)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 12,
                        flexShrink: 0,
                      }}
                    >
                      {m.sender === 'user' ? '👤' : '🤖'}
                    </div>
                    <div
                      style={{
                        background: m.sender === 'user' ? 'var(--accent)' : 'var(--panel-2)',
                        color: m.sender === 'user' ? '#fff' : 'var(--text)',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius)',
                        fontSize: 13,
                        lineHeight: 1.55,
                        border: m.sender === 'user' ? 'none' : '1px solid var(--line)',
                        whiteSpace: 'pre-line',
                        wordBreak: 'break-word',
                      }}
                    >
                      {m.sender === 'bot' ? <FormattedText text={m.text} /> : m.text}
                    </div>
                  </div>
                </div>
              ))}
              {typing && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--panel-2)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>
                    🤖
                  </div>
                  <div style={{ background: 'var(--panel-2)', border: '1px solid var(--line)', padding: '8px 14px', borderRadius: 'var(--radius)', fontSize: 12, color: 'var(--text-faint)' }}>
                    Thinking and gathering advice…
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* CHAT INPUT FORM */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              style={{
                display: 'flex',
                padding: 12,
                borderTop: '1px solid var(--line)',
                gap: 8,
                background: 'rgba(0,0,0,0.15)',
              }}
            >
              <input
                type="text"
                className="ui-input"
                style={{ flex: 1, margin: 0, height: 40 }}
                placeholder={`Ask any career or academic question for ${activeCategory}s...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <Button type="submit" variant="primary" style={{ padding: '0 16px', height: 40 }}>
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
