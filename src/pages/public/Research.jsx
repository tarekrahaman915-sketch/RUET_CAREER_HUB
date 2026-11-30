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
    focus: '5G/6G millimeter-wave antennas, metamaterial frequency selective surfaces, radar front-ends, and vector network analysis.',
    head: 'Dr. Md. Munjure Mowla',
    leadPhoto: '/online-avatars/lab-dir-1.jpg',
    leadProfileId: 'fac-dr-md-munjure-mowla',
    figureUrl: '/lab-figures/lab-rf-microwave.svg',
    figureCaption: 'Anechoic chamber RF testbed, standard gain horn, and Keysight 4-port VNA (28–60 GHz).',
    badge: '📡 RF, Microwave & Waveguides',
    members: 14,
    room: 'Room 304, Academic Building-1, RUET'
  },
  {
    name: 'Signal Processing, Embedded Systems & IoT Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: 'Real-time biomedical DSP (ECG/EEG), STM32 Cortex-M7 RTOS firmware, and LoRaWAN long-range sensor networks.',
    head: 'Dr. Shah Ariful Hoque Chowdhury',
    leadPhoto: '/online-avatars/lab-dir-2.jpg',
    leadProfileId: 'fac-dr-shah-ariful-hoque-chowdhury',
    figureUrl: '/lab-figures/lab-dsp-iot.svg',
    figureCaption: 'Real-time biomedical DSP pipeline, STM32 Cortex-M7 core, and LoRa long-range telemetry.',
    badge: '🌐 Real-Time DSP & IoT Telemetry',
    members: 18,
    room: 'Room 308, Academic Building-1, RUET'
  },
  {
    name: 'Artificial Intelligence & Medical Computer Vision Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: 'Deep learning for medical image diagnostics, multimodal transformers, and Grad-CAM explainable AI.',
    head: 'Dr. Mst. Fateha Samad',
    leadPhoto: '/online-avatars/lab-dir-3.jpg',
    leadProfileId: 'fac-dr-mst-fateha-samad',
    figureUrl: '/lab-figures/lab-ai-vision.svg',
    figureCaption: 'Multi-GPU medical vision pipeline, DenseNet attention layers, and Grad-CAM visual heatmaps.',
    badge: '🧠 Deep Learning & Biomedical Diagnostics',
    members: 22,
    room: 'Academic Building-1, 3rd Floor, RUET'
  },
  {
    name: 'Power Electronics, Renewable Energy & Smart Grid Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: 'High-frequency GaN resonant DC-DC converters, solar MPPT, bidirectional EV chargers, and microgrid telemetry.',
    head: 'Dr. Md. Kamal Hosain',
    leadPhoto: '/online-avatars/lab-dir-4.jpg',
    leadProfileId: 'fac-dr-md-kamal-hosain',
    figureUrl: '/lab-figures/lab-power-electronics.svg',
    figureCaption: 'High-voltage GaN test fixture, Chroma DC source, and Tektronix 1 GHz scope ZVS bench.',
    badge: '⚡ Power Electronics & Resonant Drives',
    members: 16,
    room: 'Power & Telemetry Lab, Academic Building-1, RUET'
  },
  {
    name: 'Autonomous Robotics & Mechatronics Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: 'Unmanned aerial vehicles (UAVs), 6-DOF industrial manipulators, PID trajectory tracking, and 360° LiDAR SLAM.',
    head: 'Dr. Md. Rabiul Hasan',
    leadPhoto: '/online-avatars/lab-dir-5.jpg',
    leadProfileId: 'fac-dr-md-rabiul-hasan',
    figureUrl: '/lab-figures/lab-robotics-mechatronics.svg',
    figureCaption: 'Autonomous UAV flight arena, 6-DOF industrial manipulator, and 360° LiDAR SLAM mapping.',
    badge: '🤖 Robotics & Autonomous Systems',
    members: 15,
    room: 'Robotics Workshop & Automation Lab, RUET'
  },
  {
    name: 'Advanced Telemetry & Smart Infrastructure Lab',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    focus: 'Smart sensor telemetry, structural health monitoring, high-modulus composite materials, and seismic vibration acquisition.',
    head: 'Dr. Tushar Kanti Roy',
    leadPhoto: '/online-avatars/lab-dir-6.jpg',
    leadProfileId: 'fac-dr-tushar-kanti-roy',
    figureUrl: '/lab-figures/lab-structural-earthquake.svg',
    figureCaption: '500 kN hydraulic cyclic reaction frame, LVDT sensor telemetry, and cyclic hysteresis loop.',
    badge: '🏗️ Smart Telemetry & Structural Testing',
    members: 12,
    room: 'Heavy Telemetry & Materials Testing Lab, RUET'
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
                        {author?.coAuthor && (
                          <p style={{ fontSize: 11, color: 'var(--signal)', margin: '0 0 3px', fontWeight: 500 }}>
                            Co-Researcher: {author.coAuthor}
                          </p>
                        )}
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
            <div className="page-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))' }}>
              {labs.map((lab) => (
                <Card key={lab.name}>
                  {/* Lab Testbed / Online Diagram Figure */}
                  {lab.figureUrl && (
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
                        src={lab.figureUrl}
                        alt={`${lab.name} Testbench Schematic`}
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxHeight: 220,
                          objectFit: 'contain',
                          display: 'block',
                          background: '#080d1a',
                        }}
                        loading="lazy"
                      />
                      {lab.figureCaption && (
                        <div
                          style={{
                            padding: '6px 10px',
                            background: 'rgba(0,0,0,0.4)',
                            borderTop: '1px solid var(--line)',
                            fontSize: 11,
                            color: 'var(--text-faint)',
                            fontStyle: 'italic',
                          }}
                        >
                          {lab.figureCaption}
                        </div>
                      )}
                    </div>
                  )}

                  {lab.badge && (
                    <div style={{ marginBottom: 8 }}>
                      <span className="tag" style={{ background: 'rgba(56,189,248,0.1)', color: 'var(--signal)', border: '1px solid var(--line-bright)' }}>
                        {lab.badge}
                      </span>
                    </div>
                  )}

                  <b style={{ fontSize: 15.5, color: 'var(--text)', display: 'block', marginBottom: 6, lineHeight: 1.35 }}>
                    {lab.name}
                  </b>

                  <p style={{ fontSize: 13, color: 'var(--text-mute)', margin: '0 0 10px', lineHeight: 1.5 }}>
                    {lab.focus}
                  </p>

                  <p style={{ fontSize: 12, color: 'var(--text-faint)', margin: '0 0 12px' }}>
                    📍 {lab.room}
                  </p>

                  {/* Lab Lead Professor with Real Portrait Photo */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid var(--line)',
                      borderRadius: 'var(--radius)',
                      marginBottom: 10,
                    }}
                  >
                    <Avatar person={{ photoUrl: lab.leadPhoto, name: lab.head }} size={38} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <small style={{ fontSize: 10, color: 'var(--text-faint)', textTransform: 'uppercase', display: 'block' }}>
                        Lab Director / Lead
                      </small>
                      <b style={{ fontSize: 13, color: 'var(--text)', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {lab.head}
                      </b>
                    </div>
                    {lab.leadProfileId && (
                      <Link to={`/people/${lab.leadProfileId}`} style={{ fontSize: 11.5, color: 'var(--signal)', fontWeight: 600 }}>
                        Profile →
                      </Link>
                    )}
                  </div>

                  <div className="entry-tags" style={{ marginTop: 8 }}>
                    <span className="chip">{(lab.department.match(/\(([^)]+)\)/) || [])[1] || lab.department}</span>
                    <span className="chip">{lab.members} Active Members</span>
                    <span className="chip">RUET Official Lab</span>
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
