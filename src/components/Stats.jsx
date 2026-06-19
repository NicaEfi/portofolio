import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 4,  suffix: '+', label: 'Projects Built' },
  { value: 2,  suffix: '+', label: 'Years of Experience' },
  { value: 20, suffix: '+', label: 'Technologies' },
]

export default function Stats() {
  const containerRef = useRef(null)

  useEffect(() => {
    const isMobile = window.innerWidth < 768

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.stat-item', containerRef.current)

      gsap.from(items, {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      if (isMobile) return

      items.forEach((item) => {
        const display = item.querySelector('.counter-display')
        if (!display) return

        const target = parseFloat(display.dataset.target)
        const proxy  = { val: 0 }

        gsap.to(proxy, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true,
          },
          onUpdate() {
            display.textContent = Math.round(proxy.val)
          },
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="py-20 border-y border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-neutral-800">
          {STATS.map(({ value, suffix, label }) => (
            <div key={label} className="stat-item flex flex-col items-center py-4 md:py-0">
              <div className="text-5xl md:text-6xl font-bold text-amber-400 tabular-nums mb-2">
                <span className="counter-display" data-target={value}>{value}</span>
                <span>{suffix}</span>
              </div>
              <p className="text-neutral-500 text-sm tracking-[0.2em] uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
