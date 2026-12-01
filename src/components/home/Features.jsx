import useReveal from '../../hooks/useReveal.js'

const ROLES = [
  {
    idx: 'R.01',
    title: 'Student',
    desc: 'Build a living profile that becomes your career record.',
    chips: ['Resume & transcript', 'Skill & portfolio tracker', 'Applied jobs history', 'Career analytics'],
    icon: (
      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /></svg>
    ),
  },
  {
    idx: 'R.02',
    title: 'Alumni',
    desc: 'Give back through mentorship, referrals, and hiring.',
    chips: ['Experience timeline', 'Mentorship & AMAs', 'Company referrals', 'Post jobs & internships'],
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4" /><path d="M5 20c1.5-4 4.5-6 7-6s5.5 2 7 6" /></svg>
    ),
  },
  {
    idx: 'R.03',
    title: 'Faculty',
    desc: 'Guide research groups and vouch for your students.',
    chips: ['Research groups & labs', 'Student evaluation', 'Publication upload', 'Reference letters'],
    icon: (
      <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h7" /><circle cx="19" cy="18" r="2" /></svg>
    ),
  },
  {
    idx: 'R.04',
    title: 'Recruiter',
    desc: 'Search, shortlist, and hire straight from campus.',
    chips: ['Resume & skill search', 'Candidate ranking', 'Interview scheduling', 'Applicant analytics'],
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /></svg>
    ),
  },
  {
    idx: 'R.05',
    title: 'Admin',
    desc: 'Keep the whole board verified, safe, and running.',
    chips: ['Verification & moderation', 'Placement reports', 'Access control', 'Audit logs'],
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>
    ),
  },
]

const AI_CARDS = [
  {
    title: 'Resume Reviewer & ATS Checker',
    desc: "Scores your resume against real applicant tracking systems and flags what's missing.",
    icon: <svg viewBox="0 0 24 24"><path d="M6 4h9l4 4v12H6z" /><path d="M9 12h6M9 16h6" /></svg>,
  },
  {
    title: 'Skill Gap Analysis & Roadmap',
    desc: 'Compares your profile to your target role and lays out the exact path to close it.',
    icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12h8M12 8v8" /></svg>,
  },
  {
    title: 'Mock Interviews',
    desc: 'Voice and video interview practice — technical, HR, behavioral — with instant scoring.',
    icon: <svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>,
  },
  {
    title: 'Career Prediction & Risk Analysis',
    desc: 'Reads your trajectory against outcomes from students with similar profiles.',
    icon: <svg viewBox="0 0 24 24"><path d="M4 12h4l3-8 4 16 3-8h2" /></svg>,
  },
  {
    title: 'Job & Internship Matching',
    desc: 'Ranks open roles by fit, not just keyword overlap, across jobs and internships alike.',
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="7" cy="7" r="3" /><circle cx="17" cy="7" r="3" /><path d="M4 20c0-3 3-5 3-5M20 20c0-3-3-5-3-5" /><circle cx="12" cy="16" r="3" /></svg>
    ),
  },
  {
    title: 'Cover Letter & LinkedIn Optimizer',
    desc: 'Drafts company-specific letters and tightens your public profile for recruiters.',
    icon: <svg viewBox="0 0 24 24"><path d="M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z" /></svg>,
  },
]

const PILLARS = [
  { num: '01', title: 'Job Portal', desc: 'Campus, remote, government, and referral roles with one-click apply.' },
  { num: '02', title: 'Internship Portal', desc: 'Summer, research, and industrial internships with verified certificates.' },
  { num: '03', title: 'Study Abroad', desc: 'Funded scholarships, a personal application tracker, and alumni who already made the move.' },
  { num: '04', title: 'Research Hub', desc: 'Research groups, publications, patents, and lab equipment booking.' },
  { num: '05', title: 'Skill Development', desc: 'Roadmaps for IoT, VLSI, DSP, RF, and cloud — plus coding practice.' },
  { num: '06', title: 'Mentorship', desc: 'Book real sessions with alumni, synced to your calendar.' },
  { num: '07', title: 'Community', desc: 'Department feed, discussion forum, and anonymous Q&A.' },
  { num: '08', title: 'Startup Hub', desc: 'Pitch decks, co-founder search, and investor connect.' },
]

export default function Features() {
  const [aiRef, aiVisible] = useReveal()
  const [pillarsRef, pillarsVisible] = useReveal()

  return (
    <>
      {/* AI INTELLIGENCE */}
      <section className="section" id="ai">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>AI running underneath every decision.</h2>
            </div>
            <p className="sec-desc">Not a chatbot bolted on top — AI woven into resumes, interviews, and matching.</p>
          </div>

          <div ref={aiRef} className={`ai-grid reveal ${aiVisible ? 'in' : ''}`}>
            {AI_CARDS.map((card) => (
              <div className="ai-card" key={card.title}>
                <div className="ai-icon">{card.icon}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM PILLARS */}
      <section className="section" id="pillars">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Everything a career touches, in one place.</h2>
            </div>
            <p className="sec-desc">Eight connected modules, from first internship to a funded PhD.</p>
          </div>

          <div ref={pillarsRef} className={`pillars reveal ${pillarsVisible ? 'in' : ''}`}>
            {PILLARS.map((p) => (
              <div className="pillar" key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI CAREER & ACADEMIC ADVISOR CTA */}
      <section className="section" id="ai-advisor" style={{ padding: '48px 0 32px' }}>
        <div className="wrap">
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(14, 165, 233, 0.05) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: 20,
              padding: '36px 32px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ maxWidth: 560 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--success-dim)', border: '1px solid rgba(34, 197, 94, 0.35)', padding: '4px 12px', borderRadius: 999, marginBottom: 12 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success)' }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--success)' }}>RUET Career AI Advisor · 24/7 Live</span>
              </div>
              <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, margin: '0 0 10px', color: 'var(--text)' }}>
                Need guideline? We're here to help.
              </h2>
              <p style={{ color: 'var(--text-mute)', fontSize: 15, margin: 0, lineHeight: 1.6 }}>
                Get instant advice on <strong>DAAD & US higher studies</strong>, <strong>Embedded & Software engineering roadmaps</strong>, <strong>undergraduate research</strong>, and <strong>ATS resume preparation</strong>.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => window.openAIChat && window.openAIChat()}
                style={{
                  background: 'linear-gradient(135deg, #0084ff 0%, #0066cc 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 12,
                  padding: '14px 24px',
                  fontSize: 14.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  boxShadow: '0 6px 20px rgba(0, 132, 255, 0.4)',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 132, 255, 0.55)' }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 132, 255, 0.4)' }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 3c-5.5 0-10 3.8-10 8.5 0 2.7 1.5 5.1 3.9 6.6-.2 1.4-1 2.9-2.1 3.8 2.2.1 4.5-.6 6.1-1.7.7.2 1.4.3 2.1.3 5.5 0 10-3.8 10-8.5S17.5 3 12 3z"/>
                </svg>
                <span>Need guideline? Ask AI Advisor</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
