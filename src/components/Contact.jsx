import { useState } from 'react'
import { FiMail, FiGithub, FiLinkedin, FiCopy, FiCheck } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EMAIL        = 'inica3107@yahoo.com'
const GITHUB_URL   = 'https://github.com/NicaEfi'
const LINKEDIN_URL = 'https://www.linkedin.com/in/ioana-efi-nica-131b322ba/'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const ref = useScrollReveal('.reveal')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      const el = document.createElement('textarea')
      el.value = EMAIL
      el.style.position = 'fixed'
      el.style.opacity  = '0'
      document.body.appendChild(el)
      el.focus()
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="contact" className="py-24 bg-neutral-900/30" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 text-center">

        <span className="reveal block text-xs text-amber-400 tracking-[0.3em] uppercase font-medium mb-3">
          Contact
        </span>
        <h2 className="reveal text-4xl md:text-5xl font-bold mb-5 leading-tight">
          Let's work together
        </h2>

        <p className="reveal text-neutral-500 max-w-md mx-auto mb-12 leading-relaxed">
          I'm open to junior and mid-level frontend roles. Feel free to reach out — I usually respond within 24 hours.
        </p>

        <div className="reveal flex items-center justify-center gap-3 mb-10 flex-wrap">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-2 text-base md:text-lg font-medium text-neutral-200 hover:text-amber-400 transition-colors"
          >
            <FiMail size={18} aria-hidden="true" />
            {EMAIL}
          </a>
          <button
            onClick={copyEmail}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-500 hover:text-amber-400 transition-all duration-150 active:scale-90"
            title="Copy email address"
            aria-label="Copy email address"
          >
            {copied
              ? <FiCheck size={15} className="text-amber-400" />
              : <FiCopy  size={15} />
            }
          </button>
        </div>

        <div className="reveal flex items-center justify-center gap-8">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-neutral-600 hover:text-neutral-200 transition-colors duration-150"
          >
            <FiGithub size={20} aria-hidden="true" />
            <span className="text-sm">GitHub</span>
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-neutral-600 hover:text-neutral-200 transition-colors duration-150"
          >
            <FiLinkedin size={20} aria-hidden="true" />
            <span className="text-sm">LinkedIn</span>
          </a>
        </div>

      </div>
    </section>
  )
}
