import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../../styles/terminal.css'
import contactData from '../../data/contact.json'
import skillsData from '../../data/skills.json'
import projectsData from '../../data/projects.json'
import experienceData from '../../data/experience.json'

const COMMANDS = {
  help: () => ([
    { text: 'Available commands:', type: 'system' },
    { text: '  about        — Who is Kiran Reddy', type: 'output' },
    { text: '  skills       — Technical skills', type: 'output' },
    { text: '  projects     — AI & dev projects', type: 'output' },
    { text: '  experience   — Work experience', type: 'output' },
    { text: '  achievements — Awards & honors', type: 'output' },
    { text: '  contact      — Get in touch', type: 'output' },
    { text: '  resume       — Open resume', type: 'output' },
    { text: '  tour         — Start guided tour', type: 'output' },
    { text: '  clear        — Clear terminal', type: 'output' },
    { text: '  exit         — Close terminal', type: 'output' },
  ]),
  about: () => ([
    { text: `╔══════════════════════════════════════╗`, type: 'success' },
    { text: `║  ${contactData.name}  ║`, type: 'success' },
    { text: `╚══════════════════════════════════════╝`, type: 'success' },
    { text: `  ${contactData.title}`, type: 'output' },
    { text: `  ${contactData.location}`, type: 'output' },
    { text: '', type: 'output' },
    { text: `  ${contactData.careerGoals}`, type: 'output' },
  ]),
  skills: () => {
    const lines = [{ text: '\n  SKILL MATRIX:', type: 'success' }]
    skillsData.categories.forEach(cat => {
      lines.push({ text: `\n  [${cat.name}]`, type: 'system' })
      cat.skills.forEach(s => {
        const bar = '█'.repeat(Math.floor(s.level / 10)) + '░'.repeat(10 - Math.floor(s.level / 10))
        lines.push({ text: `    ${s.name.padEnd(14)} ${bar} ${s.level}%`, type: 'output' })
      })
    })
    return lines
  },
  projects: () => {
    const lines = [{ text: '\n  PROJECT DATABASE:', type: 'success' }]
    projectsData.forEach(p => {
      lines.push({ text: `\n  > ${p.name}`, type: 'system' })
      lines.push({ text: `    ${p.description.slice(0, 80)}...`, type: 'output' })
      lines.push({ text: `    Tech: ${p.technologies.join(', ')}`, type: 'output' })
    })
    return lines
  },
  experience: () => {
    const lines = [{ text: '\n  EXPERIENCE LOG:', type: 'success' }]
    experienceData.forEach(e => {
      lines.push({ text: `\n  > ${e.company} — ${e.role}`, type: 'system' })
      lines.push({ text: `    Period: ${e.period}`, type: 'output' })
      lines.push({ text: `    ${e.description}`, type: 'output' })
    })
    return lines
  },
  contact: () => ([
    { text: '\n  CONTACT CHANNELS:', type: 'success' },
    { text: `  Email:    ${contactData.email}`, type: 'output' },
    { text: `  GitHub:   ${contactData.links.github}`, type: 'output' },
    { text: `  LinkedIn: ${contactData.links.linkedin}`, type: 'output' },
    { text: `  LeetCode: ${contactData.links.leetcode}`, type: 'output' },
    { text: `  Phone:    ${contactData.phone}`, type: 'output' },
  ]),
  achievements: () => ([
    { text: '\n  ACHIEVEMENT LOG:', type: 'success' },
    { text: '  🏆 Smart India Hackathon 2025 — Finalist', type: 'output' },
    { text: '  📜 IBM/Edunet/AICTE AI Cloud Internship — Certified', type: 'output' },
  ]),
  'sudo hire kiran': () => ([
    { text: '', type: 'output' },
    { text: '  ████████████████████████████████████████', type: 'success' },
    { text: '  █                                      █', type: 'success' },
    { text: '  █   ACCESS GRANTED                     █', type: 'success' },
    { text: '  █   Hiring recommendation: APPROVED ✓  █', type: 'success' },
    { text: '  █                                      █', type: 'success' },
    { text: '  ████████████████████████████████████████', type: 'success' },
  ]),
}

export default function CyberpunkTerminal({ isOpen, onClose, onNavigate }) {
  const [history, setHistory] = useState([
    { text: 'KIRAN_OS v2.0 — Cyberpunk Terminal', type: 'system' },
    { text: 'Type "help" for available commands.', type: 'system' },
    { text: '', type: 'output' },
  ])
  const [input, setInput] = useState('')
  const bodyRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = useCallback((cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    const newLines = [{ text: `visitor@kiran-city:~$ ${cmd}`, type: 'output' }]

    if (trimmed === 'clear') {
      setHistory([])
      return
    }
    if (trimmed === 'exit') {
      onClose()
      return
    }
    if (trimmed === 'resume') {
      newLines.push({ text: '  Opening resume...', type: 'success' })
      window.open(contactData.links.resume, '_blank')
      setHistory(h => [...h, ...newLines])
      return
    }
    if (trimmed === 'tour') {
      newLines.push({ text: '  Initiating guided tour...', type: 'success' })
      setHistory(h => [...h, ...newLines])
      onClose()
      if (onNavigate) onNavigate('tour')
      return
    }

    const handler = COMMANDS[trimmed]
    if (handler) {
      newLines.push(...handler())
      if (['about', 'skills', 'projects', 'experience', 'achievements'].includes(trimmed)) {
        if (onNavigate) onNavigate(trimmed)
      }
    } else {
      newLines.push({ text: `  Command not found: ${trimmed}`, type: 'error' })
      newLines.push({ text: '  Type "help" for available commands.', type: 'system' })
    }

    setHistory(h => [...h, ...newLines])
  }, [onClose, onNavigate])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      handleCommand(input)
      setInput('')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cyberpunk Terminal Console"
          className="terminal-overlay"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <div className="terminal-header">
            <span className="terminal-header-title">KIRAN_OS TERMINAL</span>
            <button aria-label="Close terminal" className="terminal-header-close" onClick={onClose}>[X]</button>
          </div>
          <div aria-live="polite" className="terminal-body" ref={bodyRef}>
            {history.map((line, i) => (
              <div key={i} className={`terminal-line ${line.type}`}>
                {line.text}
              </div>
            ))}
          </div>
          <div className="terminal-input-line">
            <span className="terminal-prompt">visitor@kiran-city:~$</span>
            <input
              ref={inputRef}
              aria-label="Terminal command input"
              className="terminal-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
