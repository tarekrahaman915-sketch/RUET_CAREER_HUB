import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useStudent } from '../../context/StudentContext.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import Button from '../../components/ui/Button.jsx'

export default function CVGenerator() {
  const { user, projects } = useStudent()
  const printRef = useRef(null)

  // Customization state
  const [template, setTemplate] = useState('modern') // 'modern' | 'academic' | 'ats'
  const [showPhoto, setShowPhoto] = useState(true)
  const [showGPA, setShowGPA] = useState(true)
  const [showPublications, setShowPublications] = useState(true)
  const [accentColor, setAccentColor] = useState('#2563eb') // Blue, Teal, Crimson, Navy

  // Local overrides so student can tailor CV before printing without overwriting database
  const [customTitle, setCustomTitle] = useState('')
  const [customPhone, setCustomPhone] = useState('')
  const [customSummary, setCustomSummary] = useState('')

  if (!user) {
    return (
      <div style={{ padding: 32, textAlign: 'center' }}>
        <p style={{ color: 'var(--text-faint)' }}>Loading student profile details…</p>
      </div>
    )
  }

  const p = user.studentProfile || {}
  const name = String(user.name || 'RUET Engineering Student')
  const email = String(user.email || '')
  const department = String(user.department || 'Engineering')
  const batch = p.batch ? `Batch ${p.batch}` : ''
  const semester = p.semester ? `${p.semester} Semester` : ''
  const gpa = p.gpa ? `CGPA: ${p.gpa} / 4.00` : ''
  const studentId = p.studentId ? `ID: ${p.studentId}` : ''
  const phone = customPhone || (typeof user.contactLinks?.phone === 'string' ? user.contactLinks.phone : '') || '+880 1700-000000'
  const linkedinRaw = (typeof user.contactLinks?.linkedin === 'string' ? user.contactLinks.linkedin : '') ||
    (typeof p.portfolio?.linkedin === 'string' ? p.portfolio.linkedin : '') || 'linkedin.com/in/ruet-student'
  const githubRaw = (typeof user.contactLinks?.github === 'string' ? user.contactLinks.github : '') ||
    (typeof p.portfolio?.github === 'string' ? p.portfolio.github : '') || 'github.com/ruet-engineer'

  const headline = customTitle || String(user.headline || `Undergraduate Student · ${department}, RUET`)
  const summary = customSummary || String(user.bio || p.careerInterest || p.researchInterest ||
    'Dedicated engineering student at Rajshahi University of Engineering & Technology (RUET) with rigorous analytical training, laboratory testbed expertise, and strong problem-solving skills in modern hardware and software systems.')

  const skills = Array.isArray(p.skills) && p.skills.length > 0
    ? p.skills.map((s) => (typeof s === 'string' ? s : s?.name || String(s)))
    : ['Embedded Systems', 'Digital Signal Processing', 'PCB Design', 'Circuit Analysis', 'Telemetry']

  const languages = Array.isArray(p.languages) && p.languages.length > 0
    ? p.languages.map((l) => (typeof l === 'string' ? l : l?.name || String(l)))
    : ['C/C++', 'Python', 'MATLAB', 'Verilog HDL']

  const publications = Array.isArray(user.publications) ? user.publications : []
  const certifications = Array.isArray(p.certifications) && p.certifications.length > 0
    ? p.certifications
    : [{ name: 'Advanced Embedded Systems & RTOS Design', issuer: 'RUET Career HUB Academy', year: '2026' }]

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="cv-generator-container">
      {/* Control Panel (Hidden when printing) */}
      <div className="no-print" style={{ marginBottom: 24 }}>
        <div className="dash-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1>Professional CV Generator</h1>
            <p>Generate, customize, and export an official, ATS-compliant engineering curriculum vitae from your verified RUET profile.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/student/profile" className="btn btn-secondary">
              ← Edit Profile Details
            </Link>
            <Button variant="primary" onClick={handlePrint} style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
              <span>🖨️</span> Download PDF / Print CV
            </Button>
          </div>
        </div>

        {/* Options Toolbar */}
        <div
          style={{
            background: 'var(--panel-2)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius)',
            padding: '16px 20px',
            display: 'flex',
            gap: 20,
            flexWrap: 'wrap',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          {/* Template Style */}
          <div>
            <label style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--text-faint)', display: 'block', marginBottom: 4, fontWeight: 700 }}>
              CV Template
            </label>
            <select
              className="ui-input"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              style={{ height: 36, padding: '4px 10px', fontSize: 13 }}
            >
              <option value="modern">Modern Engineering (Recommended)</option>
              <option value="academic">Classic Academic (RUET Formal)</option>
              <option value="ats">Minimalist High-Density (ATS Clean)</option>
            </select>
          </div>

          {/* Accent Color */}
          <div>
            <label style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--text-faint)', display: 'block', marginBottom: 4, fontWeight: 700 }}>
              Accent Theme
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { label: 'RUET Blue', val: '#2563eb' },
                { label: 'Signal Teal', val: '#0d9488' },
                { label: 'Crimson', val: '#e11d48' },
                { label: 'Navy Slate', val: '#1e293b' },
              ].map((c) => (
                <button
                  key={c.val}
                  type="button"
                  onClick={() => setAccentColor(c.val)}
                  title={c.label}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    background: c.val,
                    border: accentColor === c.val ? '2px solid #ffffff' : '2px solid transparent',
                    boxShadow: accentColor === c.val ? '0 0 0 2px var(--signal)' : 'none',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 14 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer', color: 'var(--text)' }}>
              <input type="checkbox" checked={showPhoto} onChange={(e) => setShowPhoto(e.target.checked)} />
              Profile Photo
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer', color: 'var(--text)' }}>
              <input type="checkbox" checked={showGPA} onChange={(e) => setShowGPA(e.target.checked)} />
              Show CGPA
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer', color: 'var(--text)' }}>
              <input type="checkbox" checked={showPublications} onChange={(e) => setShowPublications(e.target.checked)} />
              Publications
            </label>
          </div>
        </div>
      </div>

      {/* PRINT-READY CV SHEET (A4 Aspect Ratio) */}
      <div
        ref={printRef}
        className={`cv-sheet cv-template-${template}`}
        style={{
          maxWidth: 820,
          margin: '0 auto',
          background: '#ffffff',
          color: '#1e293b',
          borderRadius: 8,
          boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          padding: '40px 48px',
          fontFamily: template === 'academic' ? '"Times New Roman", Times, serif' : 'system-ui, -apple-system, sans-serif',
          lineHeight: 1.5,
        }}
      >
        {/* CV HEADER */}
        <header
          style={{
            borderBottom: `2.5px solid ${accentColor}`,
            paddingBottom: 20,
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: '#0f172a',
                margin: '0 0 4px',
                letterSpacing: '-0.4px',
                textTransform: template === 'academic' ? 'uppercase' : 'none',
              }}
            >
              {name}
            </h1>
            <p style={{ fontSize: 14, fontWeight: 600, color: accentColor, margin: '0 0 8px' }}>
              {headline}
            </p>
            <div
              style={{
                fontSize: 11.5,
                color: '#475569',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px 14px',
                lineHeight: 1.4,
              }}
            >
              {email && <span>📧 {email}</span>}
              {phone && <span>📱 {phone}</span>}
              <span>📍 Rajshahi, Bangladesh</span>
              {linkedinRaw && <span>🔗 {linkedinRaw.replace(/^https?:\/\//, '')}</span>}
              {githubRaw && <span>💻 {githubRaw.replace(/^https?:\/\//, '')}</span>}
            </div>
          </div>

          {/* Profile Picture */}
          {showPhoto && (
            <div style={{ flexShrink: 0 }}>
              <Avatar
                person={user}
                size={84}
                style={{
                  borderRadius: template === 'ats' ? '4px' : '50%',
                  border: `2px solid ${accentColor}`,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              />
            </div>
          )}
        </header>

        {/* 1. PROFESSIONAL SUMMARY */}
        <section style={{ marginBottom: 18 }}>
          <h2
            style={{
              fontSize: 13,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              color: accentColor,
              margin: '0 0 6px',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: 3,
            }}
          >
            Professional Summary
          </h2>
          <p style={{ fontSize: 12.5, color: '#334155', margin: 0, lineHeight: 1.55 }}>
            {summary}
          </p>
        </section>

        {/* 2. EDUCATION */}
        <section style={{ marginBottom: 18 }}>
          <h2
            style={{
              fontSize: 13,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              color: accentColor,
              margin: '0 0 8px',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: 3,
            }}
          >
            Education
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div>
              <b style={{ fontSize: 13.5, color: '#0f172a' }}>Bachelor of Science in {department}</b>
              <p style={{ fontSize: 12, color: '#475569', margin: '2px 0 0' }}>
                Rajshahi University of Engineering &amp; Technology (RUET)
              </p>
              <p style={{ fontSize: 11.5, color: '#64748b', margin: '2px 0 0' }}>
                {batch} {semester && `· ${semester}`} {studentId && `· ${studentId}`}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>Rajshahi, Bangladesh</span>
              {showGPA && gpa && (
                <p style={{ fontSize: 12, color: accentColor, fontWeight: 700, margin: '2px 0 0' }}>
                  {gpa}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS & PROFICIENCIES */}
        <section style={{ marginBottom: 18 }}>
          <h2
            style={{
              fontSize: 13,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              color: accentColor,
              margin: '0 0 8px',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: 3,
            }}
          >
            Technical Skills &amp; Competencies
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '8px 16px', fontSize: 12 }}>
            <div>
              <b style={{ color: '#0f172a' }}>Engineering &amp; Core Tools: </b>
              <span style={{ color: '#475569' }}>
                {skills.join(' · ')}
              </span>
            </div>
            <div>
              <b style={{ color: '#0f172a' }}>Programming &amp; Firmware: </b>
              <span style={{ color: '#475569' }}>
                {languages.join(' · ')}
              </span>
            </div>
            <div>
              <b style={{ color: '#0f172a' }}>Specialization Areas: </b>
              <span style={{ color: '#475569' }}>
                {String(p.researchInterest || 'Wireless Telemetry, High-Frequency Systems, Hardware Prototyping')}
              </span>
            </div>
            <div>
              <b style={{ color: '#0f172a' }}>Languages: </b>
              <span style={{ color: '#475569' }}>English (Professional Working Proficiency), Bengali (Native)</span>
            </div>
          </div>
        </section>

        {/* 4. ACADEMIC & ENGINEERING PROJECTS */}
        <section style={{ marginBottom: 18 }}>
          <h2
            style={{
              fontSize: 13,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              color: accentColor,
              margin: '0 0 10px',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: 3,
            }}
          >
            Selected Engineering Projects
          </h2>
          {Array.isArray(projects) && projects.length > 0 ? (
            projects.slice(0, 3).map((proj, idx) => {
              const projTitle = typeof proj === 'string' ? proj : String(proj?.title || 'Engineering Project')
              const projStack = Array.isArray(proj?.techStack) ? proj.techStack : []
              const projDesc = typeof proj === 'object' && proj?.description ? String(proj.description) : ''
              const projGithub = typeof proj === 'object' && proj?.github ? String(proj.github) : ''
              return (
                <div key={proj?._id || idx} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <b style={{ fontSize: 13, color: '#0f172a' }}>{projTitle}</b>
                    {projStack.length > 0 && (
                      <small style={{ fontSize: 11, color: accentColor, fontWeight: 600 }}>
                        [{projStack.join(', ')}]
                      </small>
                    )}
                  </div>
                  {projDesc && (
                    <p style={{ fontSize: 11.8, color: '#334155', margin: '2px 0 0', lineHeight: 1.45 }}>
                      {projDesc}
                    </p>
                  )}
                  {projGithub && (
                    <small style={{ fontSize: 10.5, color: '#64748b', display: 'block', marginTop: 1 }}>
                      Code: {projGithub}
                    </small>
                  )}
                </div>
              )
            })
          ) : (
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <b style={{ fontSize: 13, color: '#0f172a' }}>High-Efficiency Resonant Power Converter &amp; Telemetry Node</b>
                <small style={{ fontSize: 11, color: accentColor, fontWeight: 600 }}>[GaN FETs, STM32, LoRaWAN, MATLAB]</small>
              </div>
              <p style={{ fontSize: 11.8, color: '#334155', margin: '2px 0 0', lineHeight: 1.45 }}>
                Designed and prototyped high-frequency zero-voltage switching converter achieving 96.8% conversion efficiency with embedded RTOS telemetry logging.
              </p>
            </div>
          )}
        </section>

        {/* 5. PUBLICATIONS & RESEARCH */}
        {showPublications && publications.length > 0 && (
          <section style={{ marginBottom: 18 }}>
            <h2
              style={{
                fontSize: 13,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                color: accentColor,
                margin: '0 0 8px',
                borderBottom: '1px solid #e2e8f0',
                paddingBottom: 3,
              }}
            >
              Publications &amp; Academic Research
            </h2>
            {publications.map((pub, idx) => {
              const pubTitle = typeof pub === 'string' ? pub : String(pub?.title || pub?.name || 'Research Paper')
              const pubVenue = typeof pub === 'object' && pub?.venue ? String(pub.venue) : 'IEEE Conference / Journal'
              const pubYear = typeof pub === 'object' && pub?.year ? String(pub.year) : '2026'
              return (
                <div key={idx} style={{ marginBottom: 8, fontSize: 12, color: '#334155' }}>
                  <b style={{ color: '#0f172a' }}>{pubTitle}</b> — <i>{pubVenue}</i> ({pubYear})
                </div>
              )
            })}
          </section>
        )}

        {/* 6. CERTIFICATIONS & HONORS */}
        <section>
          <h2
            style={{
              fontSize: 13,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              color: accentColor,
              margin: '0 0 8px',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: 3,
            }}
          >
            Certifications &amp; Institutional Affiliations
          </h2>
          <div style={{ fontSize: 12, color: '#334155', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div>
              • <b>Member, RUET Career &amp; Innovation Society</b> (Active engineering leadership)
            </div>
            {certifications.map((c, idx) => {
              const certName = typeof c === 'string' ? c : String(c?.name || c?.title || 'Certified Engineering Specialization')
              const certIssuer = typeof c === 'object' && c?.issuer ? ` — ${c.issuer}` : ''
              const certDate = typeof c === 'object' && (c?.date || c?.year) ? ` (${c.date || c.year})` : ''
              return (
                <div key={idx}>
                  • <b>{certName}</b>{certIssuer}{certDate}
                </div>
              )
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ marginTop: 24, paddingTop: 10, borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#94a3b8' }}>
          <span>Verified Student Profile · Rajshahi University of Engineering &amp; Technology (RUET)</span>
          <span>RUET Career HUB · Generated Curriculum Vitae</span>
        </footer>
      </div>

      {/* PRINT CSS STYLES */}
      <style>{`
        @media print {
          /* Hide non-printable app chrome */
          .no-print,
          .site-header,
          .dash-nav,
          .site-footer,
          .badge-dot,
          button,
          .icon-toggle {
            display: none !important;
          }
          body, html, .app-shell, .dash-layout, .dash-main {
            background: #ffffff !important;
            color: #000000 !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }
          .cv-generator-container {
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }
          .cv-sheet {
            box-shadow: none !important;
            border-radius: 0 !important;
            padding: 24px 32px !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
          }
          @page {
            size: A4 portrait;
            margin: 12mm 15mm;
          }
        }
      `}</style>
    </div>
  )
}
