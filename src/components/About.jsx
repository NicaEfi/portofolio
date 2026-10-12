import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BIO = [
  "Software Engineer at Viva Credit IFN SA, working end-to-end across the product cycle — Java/Spring Boot backends, REST APIs, Angular and React/Next.js interfaces, and GitHub Actions CI/CD pipelines. Part of a team whose work reached the 2026 Effie Awards România finalist stage.",
  "Meticulous, creative, and good with people. I'm equally comfortable building a Spring Boot microservice or a complex Angular UI — I care about the full picture, from database design to user interaction.",
]

const FACTS = [
  ['Location',  'Bucharest, Romania'],
  ['Role',      'Frontend Software Engineer'],
  ['Education', 'M.Sc. Business Eng., UPB'],
  ['Languages', 'English (C1), French (B1)'],
]

const PASSIONS = [
  {
    emoji: '🎨',
    label: 'Painting & Drawing',
    desc:  'Watercolour, sketching, acrylics — analogue thinking for a digital mind. Helps me see composition and colour the way designers do.',
  },
  {
    emoji: '⛰️',
    label: 'Mountain Hiking',
    desc:  "The mountains are my reset button. Best problem-solving happens somewhere above 2000m with no Wi-Fi.",
  },
  {
    emoji: '📷',
    label: 'Photography',
    desc:  'Capturing light, framing moments. A good photo and a good UI share the same principle: everything you leave out matters as much as what you put in.',
  },
]

export default function About() {
  const containerRef = useRef(null)

  useEffect(() => {
    const isMobile = window.innerWidth < 768

    const ctx = gsap.context(() => {
      const el        = containerRef.current
      const label     = el.querySelector('.about-label')
      const heading   = el.querySelector('.about-heading')
      const bioPara   = el.querySelectorAll('.about-bio p')
      const factsCard = el.querySelector('.about-facts')

      const trigger1 = ScrollTrigger.create({
        trigger: el,
        start:   'top 75%',
        once:    true,
        onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
          tl.from(label,   { opacity: 0, y: 16, duration: 0.45 })
            .from(heading, { opacity: 0, y: 30, duration: 0.55 }, '-=0.25')
            .from([...bioPara], { opacity: 0, y: 22, duration: 0.55, stagger: 0.14 }, '-=0.3')
            .from(factsCard, { opacity: 0, x: isMobile ? 0 : 35, duration: 0.65 }, '-=0.5')
        },
      })

      if (isMobile) {
        return () => trigger1.kill()
      }

      const passionsSection = el.querySelector('.passions-section')
      const passionsLabel   = el.querySelector('.passions-label')
      const passionsSub     = el.querySelector('.passions-subtitle')
      const passionCards    = el.querySelectorAll('.passion-card')

      gsap.set([passionsLabel, passionsSub, ...passionCards], { opacity: 0, y: 30 })
      gsap.set([...passionCards], { scale: 0.96, transformOrigin: 'bottom center' })

      ScrollTrigger.create({
        trigger: passionsSection,
        start:   'top 85%',
        once:    true,
        onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
          tl.to(passionsLabel, { opacity: 1, y: 0, duration: 0.4 })
            .to(passionsSub,   { opacity: 1, y: 0, duration: 0.4 }, '-=0.2')
            .to([...passionCards], {
              opacity: 1, y: 0, scale: 1,
              duration: 0.55, stagger: 0.13,
            }, '-=0.15')
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="py-24" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-6">

        <span className="about-label block text-xs text-amber-400 tracking-[0.3em] uppercase font-medium mb-3">
          About Me
        </span>
        <h2 className="about-heading text-4xl md:text-5xl font-bold mb-12 leading-tight">
          Who I am
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start mb-20">
          <div className="about-bio lg:col-span-3 space-y-5">
            {BIO.map((paragraph, i) => (
              <p key={i} className="text-neutral-400 leading-relaxed text-base md:text-[1.05rem]">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="about-facts lg:col-span-2">
            <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl p-7">
              <h3 className="text-xs font-semibold text-neutral-500 tracking-[0.2em] uppercase mb-6">
                Quick Facts
              </h3>
              <ul className="space-y-4">
                {FACTS.map(([key, val]) => (
                  <li key={key} className="flex justify-between items-baseline gap-4 text-sm">
                    <span className="text-neutral-600 shrink-0">{key}</span>
                    <span className="text-neutral-200 font-medium text-right">{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="passions-section">
          <div className="w-full h-px bg-neutral-800 mb-12" />

          <span className="passions-label block text-xs text-amber-400 tracking-[0.3em] uppercase font-medium mb-2">
            Beyond the code
          </span>
          <p className="passions-subtitle text-neutral-600 text-sm mb-8 max-w-md">
            Engineering is my craft, but it's not my whole world.
          </p>

          <div className="passions-grid grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PASSIONS.map(({ emoji, label, desc }) => (
              <div
                key={label}
                className="passion-card group bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 hover:border-amber-400/30 hover:bg-neutral-900 transition-all duration-300"
              >
                <span className="text-4xl mb-5 block leading-none" role="img" aria-label={label}>
                  {emoji}
                </span>
                <h4 className="font-semibold text-neutral-200 mb-2 text-sm tracking-wide">
                  {label}
                </h4>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
