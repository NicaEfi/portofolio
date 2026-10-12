import { useEffect, useRef } from 'react'
import gsap from 'gsap'

function splitWords(text) {
  return text.split(' ').map((word, i) => (
    <span key={i} className="inline-block overflow-hidden leading-[1.05]">
      <span className="word inline-block">{word}&nbsp;</span>
    </span>
  ))
}

function PhotoBlock() {
  const wrapperRef = useRef(null)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const floatTween = gsap.to(el, {
      y: -14,
      duration: 3.2,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
      delay: 1.8,
    })

    const section = el.closest('section')

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / (rect.width * 1.4)
      const dy = (e.clientY - cy) / (rect.height * 1.4)
      gsap.to(el, {
        rotateY:  dx * 18,
        rotateX: -dy * 14,
        duration: 0.55,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    const onLeave = () => {
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.9,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    if (section) {
      section.addEventListener('mousemove', onMove)
      section.addEventListener('mouseleave', onLeave)
    }

    return () => {
      floatTween.kill()
      if (section) {
        section.removeEventListener('mousemove', onMove)
        section.removeEventListener('mouseleave', onLeave)
      }
    }
  }, [])

  return (
    <div style={{ perspective: '900px' }}>
      <div
        ref={wrapperRef}
        className="hero-photo-wrapper relative w-64 md:w-72 xl:w-80 mx-auto lg:mx-0 lg:ml-auto"
        style={{ willChange: 'transform' }}
      >
        <div
          className="absolute inset-0 scale-[1.2] rounded-3xl blur-3xl bg-amber-400/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 rounded-2xl border border-amber-400/40"
          style={{ transform: 'translate(12px, 14px)' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 rounded-2xl border border-amber-400/15"
          style={{ transform: 'translate(24px, 28px)' }}
          aria-hidden="true"
        />

        <div className="hero-photo relative rounded-2xl overflow-hidden">
          <img
            src="/portrait_nobg.png"
            alt="Ioana-Efi Nica"
            className="w-full aspect-[3/4] object-contain object-bottom
                       grayscale hover:grayscale-0 transition-[filter] duration-500 ease-out"
            loading="eager"
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        </div>

        <div
          className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-amber-400"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    const el = containerRef.current

    const ctx = gsap.context(() => {
      const words        = gsap.utils.toArray('.word', el)
      const subtitle     = el.querySelector('.hero-subtitle')
      const tagline      = el.querySelector('.hero-tagline')
      const cta          = el.querySelector('.hero-cta')
      const scrollHint   = el.querySelector('.hero-scroll')
      const photoWrapper = el.querySelector('.hero-photo-wrapper')
      const photoEl      = el.querySelector('.hero-photo')

      if (isMobile) {
        gsap.from([subtitle, tagline, cta], {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.2,
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl
        .from(words, {
          y: '110%',
          opacity: 0,
          duration: 0.85,
          stagger: 0.04,
        })
        .from(subtitle,   { opacity: 0, y: 18, duration: 0.55 }, '-=0.5')
        .from(tagline,    { opacity: 0, y: 18, duration: 0.55 }, '-=0.35')
        .from(cta,        { opacity: 0, y: 18, duration: 0.55 }, '-=0.3')
        .from(scrollHint, { opacity: 0, duration: 0.4 },          '-=0.1')

      if (photoWrapper) {
        tl.from(photoEl, {
          clipPath: 'inset(0 0 100% 0 round 1rem)',
          duration: 1.1,
          ease: 'power3.inOut',
        }, 0.15)
        .from(photoWrapper.querySelectorAll('[aria-hidden="true"]'), {
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        }, '-=0.5')
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="min-h-screen flex items-center pt-24 pb-20 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-center md:gap-10">

          <div className="flex-1 min-w-0">
            <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-bold tracking-tight leading-[0.95] mb-6 select-none">
              <span className="block text-neutral-100">
                {splitWords('Ioana-Efi')}
              </span>
              <span className="block text-amber-400">
                {splitWords('Nica')}
              </span>
            </h1>

            <p className="hero-subtitle text-sm md:text-base text-neutral-500 font-medium tracking-[0.25em] uppercase mb-5">
              Frontend Software Engineer
            </p>

            <p className="hero-tagline text-neutral-400 text-base md:text-lg max-w-lg leading-relaxed mb-10">
              From Spring Boot APIs to Angular interfaces — I build full stack applications end-to-end and ship them to production.
            </p>

            <div className="hero-cta flex flex-wrap gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  if (window.__lenis) window.__lenis.scrollTo('#projects', { offset: -80 })
                }}
                className="inline-flex items-center gap-2 bg-amber-400 text-neutral-950 font-semibold px-7 py-3 rounded-full text-sm tracking-wide hover:bg-amber-300 active:scale-95 transition-all duration-150"
              >
                View Projects
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  if (window.__lenis) window.__lenis.scrollTo('#contact', { offset: -80 })
                }}
                className="inline-flex items-center gap-2 border border-neutral-700 text-neutral-300 font-semibold px-7 py-3 rounded-full text-sm tracking-wide hover:border-amber-400 hover:text-amber-400 active:scale-95 transition-all duration-150"
              >
                Get in Touch
              </a>
            </div>

            <div className="hero-scroll mt-16 flex items-center gap-3 text-neutral-700 text-xs tracking-widest uppercase">
              <span className="block w-8 h-px bg-neutral-800" />
              Scroll
            </div>
          </div>

          <div className="hidden md:block md:flex-shrink-0">
            <PhotoBlock />
          </div>

        </div>
      </div>
    </section>
  )
}
