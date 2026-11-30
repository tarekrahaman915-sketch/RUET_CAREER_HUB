import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import useApiOrSample from '../../hooks/useApiOrSample.js'
import { fileUrl } from '../../services/apiClient.js'
import { DEPARTMENTS } from '../../utils/departments.js'
import { SAMPLE_PROJECTS, SAMPLE_LABS, SAMPLE_PROFESSORS, SAMPLE_PUBLICATIONS } from '../../data/sampleData.js'
import { REAL_RESEARCH_PROJECTS } from '../../data/realProjects.js'

const TABS = ['Project Showcase', 'Research Labs', 'Professors', 'Publications']
const TYPE_TAG = { Journal: 'tag', Conference: 'tag-teal', Workshop: 'tag-amber' }

const RUET_LABS = [
  {
    name: 'Microwave, Antenna & High-Frequency RF Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: '5G/6G millimeter-wave antennas, metamaterial surfaces, radar, and RF front-end modules.',
    head: 'Dr. Md. Faruk Hossain',
    members: 14,
    room: 'Room 304, Academic Building-1, RUET'
  },
  {
    name: 'Signal Processing, Embedded Systems & IoT Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: 'Real-time DSP, biomedical ECG/EEG signal classification, RTOS firmware, and LoRa sensor networks.',
    head: 'Dr. Md. Masud Rana',
    members: 18,
    room: 'Room 308, Academic Building-1, RUET'
  },
  {
    name: 'Artificial Intelligence & Medical Computer Vision Lab',
    department: 'Computer Science & Engineering (CSE)',
    focus: 'Deep learning for medical image diagnostics, multimodal transformers, and explainable AI.',
    head: 'Prof. Dr. Md. Al Mamun',
    members: 22,
    room: 'CSE Building, 3rd Floor, RUET'
  },
  {
    name: 'Power Electronics, Renewable Energy & Smart Grid Lab',
    department: 'Electrical & Electronic Engineering (EEE)',
    focus: 'High-frequency resonant DC-DC converters, solar MPPT, bidirectional EV chargers, and microgrid telemetry.',
    head: 'Dr. Hasina Parvin',
    members: 16,
    room: 'EEE Building, Ground Floor, RUET'
  },
  {
    name: 'Autonomous Robotics & Mechatronics Lab',
    department: 'Mechanical Engineering (ME)',
    focus: 'Unmanned aerial vehicles (UAVs), industrial mobile robots, PID trajectory tracking, and automated sorting.',
    head: 'Dr. Mizanur Rahaman',
    members: 15,
    room: 'ME Workshop & Automation Lab, RUET'
  },
  {
    name: 'Earthquake Engineering & Advanced Materials Structural Lab',
    department: 'Civil Engineering (CE)',
    focus: 'Seismic retrofitting of RC infrastructure, carbon-fiber composite materials, and structural health monitoring.',
    head: 'Dr. Md. Abdul Alim',
    members: 12,
    room: 'Civil Engineering Building, Heavy Structures Lab, RUET'
  }
]

export default function Research() {
  const [tab, setTab] = useState('Project Showcase')
  const [department, setDepartment] = useState('All')
  const [q, setQ] = useState('')
  const { data: showcased, loading } = useApiOrSample('/projects/showcase', (d) => d.projects, SAMPLE_PROJECTS)

  const match = (text) => !q.trim() || text.toLowerCase().includes(q.trim().toLowerCase())
  const inDept = (d) => department === 'All' || !d || d === department || d.includes(department)

  // Merge live database projects with REAL_RESEARCH_PROJECTS
  const allProjects = useMemo(() => {
    const live = (showcased || []).map((p) => {
      // Enrich student if matches
      return {
        ...p,
        field: p.field || `${p.student?.department || 'Engineering'} Innovation`,
        author: p.author || {
          name: p.student?.name || 'Student Researcher',
          role: 'Undergraduate Researcher',
          department: p.student?.department || 'RUET',
          bio: p.description || 'Research project showcased by RUET student.',
          photoUrl: p.student?.profilePicture ? fileUrl(p.student.profilePicture.storedAs) : ''
        }
      }
    })

    const realTitles = new Set(REAL_RESEARCH_PROJECTS.map((rp) => rp.title.toLowerCase()))
    const uniqueLive = live.filter((p) => !realTitles.has((p.title || '').toLowerCase()))
    return [...REAL_RESEARCH_PROJECTS, ...uniqueLive]
  }, [showcased])

  const projects = useMemo(() => {
    return allProjects.filter(
      (p) =>
        inDept(p.department || p.author?.department || p.student?.department) &&
        match(`${p.title} ${p.description} ${p.field || ''} ${p.author?.name || ''} ${(p.techStack || []).join(' ')}`)
    )
  }, [allProjects, department, q])

  const labs = useMemo(() => {
    return RUET_LABS.filter((l) => inDept(l.department) && match(`${l.name} ${l.focus} ${l.head}`))
  }, [department, q])

  const professors = useMemo(() => {
    return SAMPLE_PROFESSORS.filter((p) => inDept(p.department) && match(`${p.name} ${p.interests}`))
  }, [department, q])

  const publications = useMemo(() => {
    return SAMPLE_PUBLICATIONS.filter((p) => match(`${p.title} ${p.authors} ${p.venue}`))
  }, [q])

  const empty = <p className="board-empty">Nothing matches that search.</p>

  return (
    <main className="page">
      <div className="wrap">
        <div className="sec-tag">RUET Research & Innovation</div>
        <h1>Labs, professors and student research</h1>
        <p className="lead">Cross-department research at RUET, from ongoing lab work to student project showcases.</p>

        {/* VERIFIED RESEARCH HUB BANNER */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 18px',
            background: 'rgba(56,189,248,0.06)',
            border: '1px solid var(--line-bright)',
            borderRadius: 'var(--radius)',
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 22 }}>🔬</span>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-mute)', lineHeight: 1.5 }}>
            <b style={{ color: 'var(--signal)' }}>Verified RUET Research Hub:</b> Showcasing real-world engineering project figures, technical schematics, author profiles with bio data, and official department publications.
          </p>
        </div>

        <div className="tab-row" role="tablist">
          {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={`btn ${tab === t ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        <div className="people-filters" style={{ marginTop: 0 }}>
          <input className="ui-input" placeholder="Search by project title, author, field or tool" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
          {tab !== 'Publications' && (
            <select className="ui-input" value={department} onChange={(e) => setDepartment(e.target.value)} aria-label="Department">
              <option value="All">All departments</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          )}
        </div>

        {/* 1. PROJECT SHOWCASE TAB */}
        {tab === 'Project Showcase' && (
          <>
            {!loading && projects.length === 0 && empty}
            <div className="page-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
              {projects.map((p) => {
                const author = p.author || p.student
                return (
                  <Card key={p._id}>
                    {/* Technical Figure Diagram */}
                    {p.figureUrl && (
                      <div
                        style={{
                          borderRadius: 'var(--radius)',
                          overflow: 'hidden',
                          border: '1px solid var(--line)',
                          marginBottom: 12,
                          background: '#0b1120',
                        }}
                      >
                        <img
                          src={p.figureUrl}
                          alt={p.title}
                          loading="lazy"
                          style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                        {p.figureCaption && (
                          <div
                            style={{
                              padding: '8px 12px',
                              fontSize: 11,
                              color: 'var(--text-faint)',
                              background: 'rgba(0,0,0,0.4)',
                              borderTop: '1px solid var(--line)',
                              lineHeight: 1.45,
                            }}
                          >
                            {p.figureCaption}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Field & Discipline Badge */}
                    {p.field && (
                      <div style={{ marginBottom: 6 }}>
                        <span className="tag tag-teal" style={{ fontSize: 11.5, fontWeight: 600 }}>{p.field}</span>
                      </div>
                    )}

                    {/* Project Title */}
                    <h3 style={{ fontSize: 16, margin: '4px 0 8px', lineHeight: 1.4, fontWeight: 700 }}>
                      {p.title}
                    </h3>

                    {/* Author Profile & Bio Data */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        padding: '10px 12px',
                        background: 'var(--panel-2)',
                        borderRadius: 'var(--radius)',
                        border: '1px solid var(--line)',
                        margin: '10px 0',
                      }}
                    >
                      <Avatar person={author} size={44} />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                          <b style={{ fontSize: 13.5, color: 'var(--text)' }}>{author?.name}</b>
                          {author?.profileId && (
                            <Link to={`/people/${author.profileId}`} style={{ fontSize: 11.5, color: 'var(--signal)', textDecoration: 'none', fontWeight: 600 }}>
                              Profile →
                            </Link>
                          )}
                        </div>
                        <p style={{ fontSize: 11.5, color: 'var(--text-mute)', margin: '1px 0 3px' }}>
                          {author?.role || 'Researcher'}{author?.batch ? ` (Batch ${author.batch})` : ''} · {(author?.department || '').replace(/Department of\s+/i, '')}
                        </p>
                        {author?.bio && (
                          <p style={{ fontSize: 11.5, color: 'var(--text-faint)', margin: 0, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {author.bio}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project Abstract / Description */}
                    {p.description && (
                      <p className="entry-desc" style={{ fontSize: 13, lineHeight: 1.55, margin: '8px 0' }}>
                        {p.description}
                      </p>
                    )}

                    {/* Key Technical Metrics */}
                    {p.metrics?.length > 0 && (
                      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${p.metrics.length}, 1fr)`, gap: 6, margin: '10px 0' }}>
                        {p.metrics.map((m, idx) => (
                          <div key={idx} style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--line)', padding: '6px 8px', borderRadius: 6, textAlign: 'center' }}>
                            <small style={{ fontSize: 10, color: 'var(--text-faint)', display: 'block', textTransform: 'uppercase' }}>{m.label}</small>
                            <b style={{ fontSize: 12, color: 'var(--signal)' }}>{m.val}</b>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Stack Chips */}
                    {p.techStack?.length > 0 && (
                      <div className="entry-tags" style={{ marginTop: 8 }}>
                        {p.techStack.map((t) => <span className="chip" key={t}>{t}</span>)}
                      </div>
                    )}

                    {/* Action Links */}
                    <div className="entry-links" style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid var(--line)', display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                      {p.paper && <a href={p.paper} target="_blank" rel="noreferrer" style={{ color: 'var(--signal)', fontWeight: 600, fontSize: 12.5 }}>📄 Research Paper ↗</a>}
                      {p.github && <a href={p.github} target="_blank" rel="noreferrer" style={{ fontSize: 12.5 }}>💻 GitHub ↗</a>}
                      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" style={{ fontSize: 12.5 }}>🌐 Live Demo ↗</a>}
                      {author?.profileId && (
                        <Link to={`/people/${author.profileId}`} style={{ marginLeft: 'auto', color: 'var(--text-mute)', fontSize: 12 }}>
                          Author Profile →
                        </Link>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          </>
        )}

        {/* 2. RESEARCH LABS TAB */}
        {tab === 'Research Labs' && (
          <>
            {labs.length === 0 && empty}
            <div className="page-grid">
              {labs.map((lab) => (
                <Card key={lab.name} title={lab.name}>
                  <p style={{ fontSize: 13, color: 'var(--text-mute)', margin: '0 0 8px' }}>{lab.focus}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-faint)', margin: '0 0 10px' }}>📍 {lab.room}</p>
                  <div className="entry-tags">
                    <span className="chip">{(lab.department.match(/\(([^)]+)\)/) || [])[1] || lab.department}</span>
                    <span className="chip">Lead: {lab.head}</span>
                    <span className="chip">{lab.members} Active Members</span>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* 3. PROFESSORS TAB */}
        {tab === 'Professors' && (
          <>
            {professors.length === 0 && empty}
            <div className="page-grid">
              {professors.map((p) => (
                <Card key={p.name}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <Avatar person={p} size={48} />
                    <div>
                      <b style={{ fontSize: 14.5, color: 'var(--text)' }}>{p.name}</b>
                      <p style={{ fontSize: 12, color: 'var(--text-mute)', margin: '2px 0 0' }}>{p.title} · {(p.department.match(/\(([^)]+)\)/) || [])[1] || p.department}</p>
                    </div>
                  </div>
                  <p className="entry-desc" style={{ fontSize: 13, lineHeight: 1.5, margin: '8px 0' }}>{p.interests}</p>
                  <div style={{ marginTop: 10 }}>
                    <Link to={`/people/${p._id}`} style={{ color: 'var(--signal)', fontSize: 13, fontWeight: 600 }}>View profile & publications →</Link>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* 4. PUBLICATIONS TAB */}
        {tab === 'Publications' && (
          <>
            {publications.length === 0 && empty}
            <div className="page-grid">
              {publications.map((p) => (
                <Card key={p.title} title={p.title}>
                  <div className="entry-tags"><span className={`tag ${TYPE_TAG[p.type] || ''}`}>{p.type}</span><span className="chip">{p.year}</span></div>
                  <p style={{ fontSize: 13, color: 'var(--text-mute)', margin: 0 }}>{p.authors}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-faint)', margin: 0 }}>{p.venue}</p>
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer noopener" style={{ color: 'var(--accent)', fontSize: 13 }}>Open paper ↗</a>}
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
