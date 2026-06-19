import { useRef } from 'react'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useScrollReveal'

/*
  Media priority per card: video > image > placeholder
  - image: put file in public/images/ and set path, e.g. '/images/wardrobe.jpg'
  - video: put file in public/videos/ and set path, e.g. '/videos/wardrobe.mp4'
*/
const PROJECTS = [
  {
    id:    1,
    title: 'Wardrobe Management Platform',
    description:
      "Full-stack web platform (Master's Thesis, in progress) for wardrobe management with business analytics, customer workflow tools, and an AI-driven outfit recommendation engine using real-time weather data and user behaviour.",
    tags:    ['Angular', 'TypeScript', 'Python', 'Node.js', 'PostgreSQL'],
    accent:  '#DD0031', // Angular red
    icon:    '👗',
    image:   null,
    video:   null,
    github:  'https://github.com/NicaEfi',
    live:    null,
  },
  {
    id:    2,
    title: 'Mobile Wardrobe Manager',
    description:
      "Full-stack React Native mobile app (Bachelor's Thesis) for wardrobe management and outfit recommendation, featuring a swipe-based UI, smart notifications, and a Python/Node.js recommendation engine.",
    tags:    ['React Native', 'TypeScript', 'Python', 'Node.js', 'SQLAlchemy'],
    accent:  '#61DAFB', // React blue
    icon:    '📱',
    image:   null,
    video:   null,
    github:  'https://github.com/NicaEfi',
    live:    null,
  },
  {
    id:    3,
    title: 'Population Registry Web App',
    description:
      'Full-stack web application for managing structured citizen data with a clean UI, Express REST API backend, and Microsoft SQL Server integration.',
    tags:    ['JavaScript', 'Node.js', 'Express', 'SQL Server', 'HTML/CSS'],
    accent:  '#339933', // Node green
    icon:    '🗂️',
    image:   null,
    video:   null,
    github:  'https://github.com/NicaEfi',
    live:    null,
  },
  {
    id:    4,
    title: 'Real-Time Weather App',
    description:
      'Weather application with dynamic UI updates built with vanilla JavaScript and a public REST API. Supports multi-city search and adapts its layout in real time.',
    tags:    ['JavaScript', 'HTML', 'CSS', 'REST API'],
    accent:  '#F7DF1E', // JS yellow
    icon:    '⛅',
    image:   null,
    video:   null,
    github:  'https://github.com/NicaEfi',
    live:    null,
  },
]

function ProjectCard({ title, description, tags, accent, icon, image, video, github, live }) {
  const videoRef = useRef(null)

  const handleMouseEnter = () => {
    if (videoRef.current && video) {
      videoRef.current.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    const v = videoRef.current
    if (!v || !video) return
    v.pause()
    v.currentTime = 0
  }

  const hasMedia = video || image

  return (
    <article
      className="reveal group relative bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-amber-400/30 transition-colors duration-300 flex flex-col"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Media area ─────────────────────────────────────────────── */}
      <div className="relative aspect-video bg-neutral-800 overflow-hidden shrink-0">
        {video ? (
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            preload="none"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          /* Styled placeholder — unique per project using accent colour */
          <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
            {/* Dark background with subtle radial glow in the project's accent colour */}
            <div className="absolute inset-0 bg-neutral-900" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(ellipse at 50% 60%, ${accent}66 0%, transparent 70%)`,
              }}
            />
            {/* Grid lines — give a "blueprint / tech dashboard" feel */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(${accent} 1px, transparent 1px), linear-gradient(90deg, ${accent} 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />
            {/* Centred icon + title */}
            <div className="relative flex flex-col items-center gap-3 select-none">
              <span className="text-5xl leading-none drop-shadow-lg">{icon}</span>
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase opacity-60"
                style={{ color: accent }}
              >
                {tags[0]}
              </span>
            </div>
            {/* Top-right accent dot */}
            <div
              className="absolute top-4 right-4 w-2 h-2 rounded-full opacity-60"
              style={{ background: accent }}
            />
          </div>
        )}

        {/* Hover overlay with links */}
        <div className="absolute inset-0 bg-neutral-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-semibold bg-neutral-800/90 hover:bg-amber-400 hover:text-neutral-950 text-neutral-200 px-4 py-2 rounded-full transition-colors duration-150"
            aria-label={`${title} source code`}
          >
            <FiGithub size={14} /> Code
          </a>
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-semibold bg-amber-400 text-neutral-950 hover:bg-amber-300 px-4 py-2 rounded-full transition-colors duration-150"
              aria-label={`${title} live demo`}
            >
              <FiExternalLink size={14} /> Live
            </a>
          )}
        </div>
      </div>

      {/* ── Card body ──────────────────────────────────────────────── */}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <h3 className="font-semibold text-base text-neutral-100">{title}</h3>
        <p className="text-sm text-neutral-500 leading-relaxed flex-1">{description}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-500 border border-neutral-700/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const ref = useScrollReveal('.reveal')

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        <span className="reveal block text-xs text-amber-400 tracking-[0.3em] uppercase font-medium mb-3">
          Projects
        </span>
        <h2 className="reveal text-4xl md:text-5xl font-bold mb-14 leading-tight">
          What I've built
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
