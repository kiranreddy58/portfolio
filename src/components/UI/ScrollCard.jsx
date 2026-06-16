import { useEffect, useState, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useCityStore from '../../hooks/useCityStore'
import { SCROLL_WAYPOINTS } from '../../utils/cityLayout'
import '../../styles/scrollCard.css'

// Import all data
import projectsData from '../../data/projects.json'
import experienceData from '../../data/experience.json'
import educationData from '../../data/education.json'
import achievementsData from '../../data/achievements.json'
import certificationsData from '../../data/certifications.json'
import contactData from '../../data/contact.json'

// Skill descriptions per skill node - ALL 19 skills
const SKILL_DESCRIPTIONS = {
  // Programming
  'skill-Python':       { name: 'Python',        desc: 'Core language for ML pipelines, FastAPI backends, scraping, and data processing.', level: 90, color: '#3b82f6', category: 'Programming' },
  'skill-JavaScript':   { name: 'JavaScript',    desc: 'Interactive browser UIs, async event flows, full-stack integration, and 3D web experiences.', level: 85, color: '#f59e0b', category: 'Programming' },
  'skill-SQL':          { name: 'SQL',            desc: 'Relational database design, query optimization, transaction management, and schema modeling.', level: 80, color: '#06b6d4', category: 'Programming' },
  'skill-Cpp':          { name: 'C++',            desc: 'Systems-level programs, competitive algorithm solutions, and performance-critical data structures.', level: 75, color: '#a78bfa', category: 'Programming' },
  'skill-C':            { name: 'C',              desc: 'Foundational expertise covering memory management, pointers, and low-level system operations.', level: 70, color: '#8b5cf6', category: 'Programming' },
  // Web
  'skill-React':        { name: 'React',          desc: 'Component-driven dashboards, custom hooks, virtual DOM optimizations, and state-aware UIs.', level: 88, color: '#38bdf8', category: 'Web Dev' },
  'skill-Node':         { name: 'Node.js',        desc: 'Async server backends, npm ecosystems, middleware layers, and real-time syncing via Socket.io.', level: 80, color: '#22c55e', category: 'Web Dev' },
  'skill-Express':      { name: 'Express',        desc: 'Fast, minimalist web servers and RESTful APIs with middleware chains and route guards.', level: 78, color: '#34d399', category: 'Web Dev' },
  'skill-FastAPI':      { name: 'FastAPI',        desc: 'High-performance Python async APIs with automatic OpenAPI docs, Pydantic models, and OAuth2.', level: 85, color: '#00ffaa', category: 'Web Dev' },
  'skill-SocketIO':     { name: 'Socket.io',      desc: 'Full-duplex bi-directional real-time communication for chat, dashboards, and multiplayer apps.', level: 70, color: '#fb923c', category: 'Web Dev' },
  // AI/ML
  'skill-XGBoost':      { name: 'XGBoost',        desc: 'Gradient-boosted decision trees for industrial predictive maintenance — 98%+ accuracy achieved.', level: 88, color: '#818cf8', category: 'AI / ML' },
  'skill-Scikit':       { name: 'scikit-learn',   desc: 'Classical ML pipelines, feature engineering, regressions, classifiers, and model evaluation.', level: 85, color: '#fb923c', category: 'AI / ML' },
  'skill-SHAP':         { name: 'SHAP',           desc: 'SHapley Additive exPlanations to decode black-box AI models and visualize feature impact.', level: 80, color: '#a78bfa', category: 'AI / ML' },
  'skill-RandomForest': { name: 'Random Forest',  desc: 'Ensemble decision tree models for classification/regression with robust generalization.', level: 82, color: '#60a5fa', category: 'AI / ML' },
  'skill-SMOTE':        { name: 'SMOTE',          desc: 'Synthetic Minority Oversampling to resolve class imbalance and improve recall in AI models.', level: 78, color: '#4ade80', category: 'AI / ML' },
  // Tools
  'skill-Git':          { name: 'Git',            desc: 'Distributed version control, branch management, CI/CD integrations, and release pipelines.', level: 90, color: '#f97316', category: 'Tools' },
  'skill-GitHub':       { name: 'GitHub',         desc: 'Open-source workflows, pull request reviews, issue tracking, and GitHub Actions CI/CD.', level: 88, color: '#e2e8f0', category: 'Tools' },
  'skill-AWS':          { name: 'AWS',            desc: 'Cloud deployments on EC2, S3, API Gateway, and Lambda serverless functions.', level: 65, color: '#f59e0b', category: 'Tools' },
  'skill-n8n':          { name: 'n8n',            desc: 'Low-code workflow automation connecting AI tools, APIs, and databases in smart pipelines.', level: 60, color: '#ff6b6b', category: 'Tools' },
}

function SkillBar({ level, color }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
        <span>Proficiency</span>
        <span style={{ color }}>{level}%</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${level}%`,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          borderRadius: 3,
          boxShadow: `0 0 10px ${color}66`,
          transition: 'width 0.6s ease'
        }} />
      </div>
    </div>
  )
}

// Helper to map neon/bright colors to higher-contrast readable equivalents in light theme
const getReadableColor = (baseColor, isLight) => {
  if (!isLight) return baseColor
  
  const colorMap = {
    '#00ffff': '#0284c7', // Cyan -> Darker Cyan/Blue
    '#00ffaa': '#15803d', // Mint -> Green
    '#a855f7': '#7e22ce', // Purple -> Dark Purple
    '#bf5af2': '#7e22ce', // Light Purple -> Dark Purple
    '#38bdf8': '#0284c7', // Sky Blue -> Dark Blue
    '#22c55e': '#15803d', // Node Green -> Forest Green
    '#34d399': '#16a34a', // Express Emerald -> Emerald
    '#fb923c': '#c2410c', // Orange -> Dark Orange
    '#818cf8': '#4f46e5', // XGBoost Indigo -> Indigo
    '#a78bfa': '#6d28d9', // SHAP Purple -> Deep Purple
    '#60a5fa': '#1d4ed8', // RandomForest Blue -> Blue
    '#4ade80': '#15803d', // SMOTE Green -> Green
    '#f97316': '#c2410c', // Git Orange -> Orange-Red
    '#e2e8f0': '#475569', // GitHub Slate -> Dark Slate
    '#f59e0b': '#b45309', // AWS Amber -> Dark Amber
    '#ff6b6b': '#dc2626', // n8n Red -> Red
    '#3b82f6': '#1d4ed8', // Python Blue -> Royal Blue
    '#ffd700': '#b45309', // Gold -> Amber-brown
    '#06b6d4': '#0891b2', // Cyan-Blue -> Teal
    '#0ea5e9': '#0284c7', // Electric Blue -> Sky Blue
  }
  
  return colorMap[baseColor] || baseColor
}

function CardContent({ waypoint, theme }) {
  const { id, district, title, subtitle, description } = waypoint
  const isLight = theme === 'light'

  // --- SKILL NODES ---
  if (id.startsWith('skill-')) {
    const skill = SKILL_DESCRIPTIONS[id]
    if (!skill) {
      return (
        <>
          <div className="sc-badge" style={{ background: isLight ? 'rgba(71,85,105,0.08)' : '#a78bfa22', color: isLight ? '#475569' : '#a78bfa', borderColor: isLight ? 'rgba(71,85,105,0.2)' : '#a78bfa44' }}>
            ⬡ SKILL CONSTELLATION
          </div>
          <h2 className="sc-title">{subtitle}</h2>
          <p className="sc-desc">{description}</p>
        </>
      )
    }
    const skillColor = getReadableColor(skill.color, isLight)
    const categoryColors = { 'Programming': '#00ffff', 'Web Dev': '#bf5af2', 'AI / ML': '#0a84ff', 'Tools': '#f59e0b' }
    const catColor = getReadableColor(categoryColors[skill.category] || '#a78bfa', isLight)
    
    return (
      <>
        <div className="sc-badge" style={{ background: `${skillColor}15`, color: skillColor, borderColor: `${skillColor}35` }}>
          ⬡ SKILL CONSTELLATION
        </div>
        <h2 className="sc-title" style={{ color: skillColor }}>{skill.name}</h2>
        <p className="sc-subtitle" style={{ color: catColor }}>{skill.category}</p>
        <p className="sc-desc">{skill.desc}</p>
        <SkillBar level={skill.level} color={skillColor} />
      </>
    )
  }

  // --- EDUCATION ---
  if (district === 'education') {
    const edu = educationData.find(e => e.id === id)
    const eduColor = isLight ? '#15803d' : '#00ffaa'
    return (
      <>
        <div className="sc-badge" style={{ background: `${eduColor}15`, color: eduColor, borderColor: `${eduColor}35` }}>
          🎓 EDUCATION SECTOR
        </div>
        <h2 className="sc-title" style={{ color: isLight ? '#1e293b' : '#ffffff' }}>{edu ? edu.institution : subtitle}</h2>
        {edu && (
          <>
            <p className="sc-subtitle" style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.85)' }}>{edu.degree}</p>
            <p className="sc-desc">{description}</p>
            <div className="sc-stat-row">
              <div className="sc-stat">
                <span className="sc-stat-label">Period</span>
                <span className="sc-stat-value" style={{ color: eduColor }}>{edu.period}</span>
              </div>
              <div className="sc-stat">
                <span className="sc-stat-label">Score</span>
                <span className="sc-stat-value" style={{ color: isLight ? '#0284c7' : '#00ffff' }}>{edu.score}</span>
              </div>
            </div>
          </>
        )}
      </>
    )
  }

  // --- AI PROJECTS ---
  if (district === 'ai-research') {
    const proj = projectsData.find(p => p.id === id)
    const aiColor = isLight ? '#0284c7' : '#00ffff'
    return (
      <>
        <div className="sc-badge" style={{ background: `${aiColor}15`, color: aiColor, borderColor: `${aiColor}35` }}>
          🤖 AI RESEARCH ZONE
        </div>
        <h2 className="sc-title" style={{ color: isLight ? '#1e293b' : '#ffffff' }}>{proj ? proj.name : subtitle}</h2>
        {proj && (
          <>
            <p className="sc-desc">{proj.description}</p>
            <div className="sc-highlights">
              {proj.highlights.map((h, i) => (
                <span key={i} className="sc-highlight-chip" style={{ borderColor: `${aiColor}35`, color: aiColor }}>▹ {h}</span>
              ))}
            </div>
            <div className="sc-tags">
              {proj.technologies.map((t, i) => (
                <span key={i} className="sc-tag" style={{ borderColor: `${aiColor}35`, color: aiColor }}>{t}</span>
              ))}
            </div>
            <div className="sc-links">
              {proj.github && proj.github !== '#' && (
                <a href={proj.github} target="_blank" rel="noreferrer" className="sc-link">GitHub ❯</a>
              )}
              {proj.demo && proj.demo !== '#' && (
                <a href={proj.demo} target="_blank" rel="noreferrer" className="sc-link sc-link-demo">Demo ❯</a>
              )}
            </div>
          </>
        )}
      </>
    )
  }

  // --- SOFTWARE PROJECTS ---
  if (district === 'software-dev') {
    const proj = projectsData.find(p => p.id === id)
    const softColor = isLight ? '#7e22ce' : '#a855f7'
    return (
      <>
        <div className="sc-badge" style={{ background: `${softColor}15`, color: softColor, borderColor: `${softColor}35` }}>
          💻 SOFTWARE DEV ZONE
        </div>
        <h2 className="sc-title" style={{ color: softColor }}>{proj ? proj.name : subtitle}</h2>
        {proj && (
          <>
            <p className="sc-desc">{proj.description}</p>
            <div className="sc-highlights">
              {proj.highlights.map((h, i) => (
                <span key={i} className="sc-highlight-chip" style={{ borderColor: `${softColor}35`, color: softColor }}>▹ {h}</span>
              ))}
            </div>
            <div className="sc-tags">
              {proj.technologies.map((t, i) => (
                <span key={i} className="sc-tag" style={{ borderColor: `${softColor}35`, color: softColor }}>{t}</span>
              ))}
            </div>
            <div className="sc-links">
              {proj.github && proj.github !== '#' && (
                <a href={proj.github} target="_blank" rel="noreferrer" className="sc-link">GitHub ❯</a>
              )}
              {proj.demo && proj.demo !== '#' && (
                <a href={proj.demo} target="_blank" rel="noreferrer" className="sc-link sc-link-demo">Demo ❯</a>
              )}
            </div>
          </>
        )}
      </>
    )
  }

  // --- EXPERIENCE ---
  if (district === 'experience') {
    const exp = experienceData.find(e => e.id === id)
    const expColor = isLight ? '#0284c7' : '#0ea5e9'
    return (
      <>
        <div className="sc-badge" style={{ background: `${expColor}15`, color: expColor, borderColor: `${expColor}35` }}>
          🏢 EXPERIENCE DISTRICT
        </div>
        <h2 className="sc-title" style={{ color: expColor }}>{exp ? exp.company : subtitle}</h2>
        {exp && (
          <>
            <p className="sc-subtitle" style={{ color: expColor }}>{exp.role}</p>
            <p className="sc-period">{exp.period}</p>
            <p className="sc-desc">{exp.description}</p>
            <ul className="sc-list">
              {exp.highlights.map((h, i) => <li key={i} style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.7)' }}>{h}</li>)}
            </ul>
            <div className="sc-tags">
              {exp.technologies.map((t, i) => (
                <span key={i} className="sc-tag" style={{ borderColor: `${expColor}35`, color: expColor }}>{t}</span>
              ))}
            </div>
          </>
        )}
      </>
    )
  }

  // --- SUBWAY / TIMELINE ---
  if (id === 'subway') {
    const subColor = isLight ? '#b45309' : '#f59e0b'
    return (
      <>
        <div className="sc-badge" style={{ background: `${subColor}15`, color: subColor, borderColor: `${subColor}35` }}>
          🚇 TIMELINE SUBWAY
        </div>
        <h2 className="sc-title" style={{ color: subColor }}>Career Timeline</h2>
        <div className="sc-timeline">
          <div className="sc-tl-item">
            <span className="sc-tl-year" style={{ color: isLight ? '#0284c7' : '#00ffff' }}>2021</span>
            <span className="sc-tl-text" style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.7)' }}>Sasi Jr. College — Intermediate MPC · 947/1000</span>
          </div>
          <div className="sc-tl-item">
            <span className="sc-tl-year" style={{ color: isLight ? '#0284c7' : '#38bdf8' }}>2023</span>
            <span className="sc-tl-text" style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.7)' }}>Joined ANITS — B.Tech CS (AI &amp; ML) begins</span>
          </div>
          <div className="sc-tl-item">
            <span className="sc-tl-year" style={{ color: isLight ? '#7e22ce' : '#a855f7' }}>2024</span>
            <span className="sc-tl-text" style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.7)' }}>Codetech Frontend Intern — React Development</span>
          </div>
          <div className="sc-tl-item">
            <span className="sc-tl-year" style={{ color: subColor }}>2025</span>
            <span className="sc-tl-text" style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.7)' }}>IBM AI Cloud Intern · SIH Finalist · Major AI Projects</span>
          </div>
        </div>
      </>
    )
  }

  // --- CERTIFICATIONS ---
  if (district === 'certification-highway') {
    const cert = certificationsData.find(c => c.id === id)
    const certColor = isLight ? '#0891b2' : '#06b6d4'
    const certTitleColor = cert ? (isLight ? getReadableColor(cert.color, true) : cert.color) : certColor
    
    return (
      <>
        <div className="sc-badge" style={{ background: `${certColor}15`, color: certColor, borderColor: `${certColor}35` }}>
          🏅 BADGES
        </div>
        <h2 className="sc-title" style={{ color: certTitleColor }}>{cert ? cert.title : subtitle}</h2>
        {cert && (
          <>
            <p className="sc-subtitle" style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.6)' }}>{cert.issuer}</p>
            <p className="sc-desc">Verified Professional Credential — {description}</p>
            {cert.image && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{
                    width: 90,
                    height: 90,
                    objectFit: 'contain',
                    borderRadius: 8,
                    border: `1px solid ${certTitleColor}44`,
                    background: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.05)',
                    padding: 6
                  }}
                />
              </div>
            )}
          </>
        )}
      </>
    )
  }

  // --- ACHIEVEMENT STADIUM ---
  if (id === 'achievement-stadium') {
    const achColor = isLight ? '#b45309' : '#ffd700'
    return (
      <>
        <div className="sc-badge" style={{ background: `${achColor}15`, color: achColor, borderColor: `${achColor}35` }}>
          🏆 ACHIEVEMENT ARENA
        </div>
        <h2 className="sc-title" style={{ color: achColor }}>Honors &amp; Awards</h2>
        <div className="sc-achievements">
          {achievementsData.map(a => (
            <div key={a.id} className="sc-achievement-item" style={{ borderLeftColor: achColor }}>
              <div className="sc-achievement-title" style={{ color: achColor }}>🏆 {a.title}</div>
              <div className="sc-achievement-desc" style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.65)' }}>{a.description}</div>
              <div className="sc-achievement-date">{a.date}</div>
            </div>
          ))}
        </div>
      </>
    )
  }

  // --- AI CORE / CONTACT ---
  if (id === 'ai-core') {
    return (
      <>
        <div className="sc-badge" style={{ background: 'rgba(0, 255, 255, 0.12)', color: isLight ? '#0284c7' : '#00ffff', borderColor: 'rgba(0, 255, 255, 0.25)' }}>
          ⚡ AI CORE COMMAND
        </div>
        <h2 className="sc-title" style={{ color: isLight ? '#0f172a' : '#ffffff' }}>{contactData.name}</h2>
        <p className="sc-subtitle" style={{ color: '#0ea5e9' }}>AI Engineer &amp; Full Stack Developer</p>
        <p className="sc-desc" style={{ fontStyle: 'italic', color: isLight ? '#475569' : 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
          "{contactData.careerGoals}"
        </p>
        <div className="sc-links" style={{ flexWrap: 'wrap', gap: '8px' }}>
          <a href={contactData.links?.github} target="_blank" rel="noreferrer" className="sc-link">GitHub ❯</a>
          <a href={contactData.links?.linkedin} target="_blank" rel="noreferrer" className="sc-link">LinkedIn ❯</a>
          {contactData.links?.leetcode && (
            <a href={contactData.links.leetcode} target="_blank" rel="noreferrer" className="sc-link" style={{ color: '#ffa116', borderColor: 'rgba(255, 161, 22, 0.4)', background: 'rgba(255, 161, 22, 0.05)' }}>LeetCode ❯</a>
          )}
          <a href={`mailto:${contactData.email}`} className="sc-link">Email ❯</a>
          <a href={contactData.links?.resume} target="_blank" rel="noreferrer" className="sc-link sc-link-demo">Resume ❯</a>
        </div>
      </>
    )
  }

  // --- OVERVIEW (default/city entrance) ---
  const badgeColor = isLight ? '#475569' : '#ffffff88'
  return (
    <>
      <div className="sc-badge" style={{ background: isLight ? 'rgba(71, 85, 105, 0.08)' : '#ffffff11', color: badgeColor, borderColor: isLight ? 'rgba(71, 85, 105, 0.2)' : '#ffffff22' }}>
        🌆 CYBERPUNK CITY
      </div>
      <h2 className="sc-title" style={{ color: isLight ? '#1e293b' : '#00ffff' }}>{contactData.name} Portfolio</h2>
      <p className="sc-desc">{description}</p>
      <div className="sc-hints">
        <div className="sc-hint" style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.4)' }}>↓ Scroll to explore the city</div>
        <div className="sc-hint" style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.4)' }}>🖱️ Click buildings to inspect</div>
      </div>
    </>
  )
}

export default function ScrollCard() {
  const scrollIndex = useCityStore(s => s.scrollIndex)
  const cityEntered = useCityStore(s => s.cityEntered)
  const theme = useCityStore(s => s.theme)
  const [visible, setVisible] = useState(false)
  const [displayIndex, setDisplayIndex] = useState(0)
  const prevIndex = useRef(0)
  const showTimerRef = useRef(null)

  useEffect(() => {
    if (!cityEntered) return

    clearTimeout(showTimerRef.current)

    if (scrollIndex !== prevIndex.current) {
      setVisible(false)
      showTimerRef.current = setTimeout(() => {
        setDisplayIndex(scrollIndex)
        prevIndex.current = scrollIndex
        setVisible(true)
      }, 180)
    } else {
      setDisplayIndex(scrollIndex)
      prevIndex.current = scrollIndex
      setVisible(true)
    }

    return () => clearTimeout(showTimerRef.current)
  }, [scrollIndex, cityEntered])

  if (!cityEntered) return null

  const waypoint = SCROLL_WAYPOINTS[displayIndex]
  if (!waypoint) return null

  const getCategoryColor = (wp) => {
    if (wp.district === 'ai-research') return '#00ffff'
    if (wp.district === 'software-dev') return '#a855f7'
    if (wp.district === 'experience') return '#0ea5e9'
    if (wp.district === 'education') return '#00ffaa'
    if (wp.id === 'achievement-stadium') return '#ffd700'
    if (wp.district === 'certification-highway') return '#06b6d4'
    if (wp.id === 'subway') return '#f59e0b'
    if (wp.id === 'ai-core') return '#00ffff'
    if (wp.id.startsWith('skill-')) return '#a78bfa'
    return '#ffffff'
  }

  return (
    <>
      {/* Right-side navigation dots */}
      <div className="scroll-dots-container">
        {SCROLL_WAYPOINTS.map((wp, idx) => {
          const isActive = idx === scrollIndex
          const color = getCategoryColor(wp)
          return (
            <div
              key={wp.id}
              className={`scroll-dot-wrapper ${isActive ? 'active' : ''}`}
              onClick={() => {
                const store = useCityStore.getState()
                store.setProgrammaticScroll(true)
                store.setScrollIndex(idx)
                store.setScrollProgress(idx)
                
                if (wp.building) {
                  store.selectBuilding(wp.building)
                } else {
                  store.deselectBuilding()
                }

                window.scrollTo({ top: idx * window.innerHeight, behavior: 'smooth' })
                
                // Release scroll suppression lock after animation completes
                setTimeout(() => {
                  useCityStore.getState().setProgrammaticScroll(false)
                }, 850)
              }}
              title={wp.title}
            >
              <div
                className="scroll-dot"
                style={{
                  backgroundColor: isActive ? color : 'var(--dot-inactive, rgba(255,255,255,0.2))',
                  boxShadow: isActive ? `0 0 10px ${color}` : 'none'
                }}
              />
              <span className="scroll-dot-label" style={{ color: isActive ? color : 'var(--dot-label-inactive, rgba(255,255,255,0.4))' }}>
                {wp.title}
              </span>
            </div>
          )
        })}
      </div>

      {/* Bottom-center content card */}
      <div style={{
        position: 'fixed',
        bottom: '16px',
        left: '0',
        right: '0',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 1000,
        pointerEvents: 'none',
      }}>
        <AnimatePresence mode="wait">
          {visible && (
            <motion.div
              key={displayIndex}
              className="scroll-card-overlay"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ pointerEvents: 'auto', position: 'relative' }}
            >
              <CardContent waypoint={waypoint} theme={theme} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
