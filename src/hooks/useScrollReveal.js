import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(selector = '.reveal', fromVars = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    if (window.innerWidth < 768) return

    const elements = Array.from(container.querySelectorAll(selector))
    if (!elements.length) return

    gsap.set(elements, { opacity: 0, y: 40, ...fromVars })

    const trigger = ScrollTrigger.create({
      trigger: container,
      start:   'top 82%',
      once:    true,
      onEnter: () => {
        gsap.to(elements, {
          opacity:  1,
          y:        0,
          duration: 0.75,
          ease:     'power2.out',
          stagger:  0.1,
          overwrite: 'auto',
          onComplete() {
            gsap.set(elements, { clearProps: 'opacity,y,transform' })
          },
        })
      },
    })

    return () => {
      trigger.kill()
      gsap.set(elements, { clearProps: 'all' })
    }
  }, [selector])

  return ref
}
