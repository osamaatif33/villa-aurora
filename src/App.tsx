import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Scene3D } from './components/Scene3D'
import { OverlayHUD } from './components/OverlayHUD'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const scrollProgress = useRef(0)
  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const scrollProxy = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: scrollProxy.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotion ? 0 : 1.2,
      onUpdate: (self) => {
        scrollProgress.current = self.progress
        setProgress(self.progress)
      },
    })
    return () => {
      trigger.kill()
    }
  }, [reducedMotion])

  const onJumpTo = useCallback(
    (target: number) => {
      const el = scrollProxy.current
      if (!el) return
      const maxScroll = el.offsetHeight - window.innerHeight
      const y = Math.max(0, Math.min(1, target)) * maxScroll
      window.scrollTo({
        top: y,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [reducedMotion]
  )

  return (
    <div className="relative">
      <Scene3D scrollProgress={scrollProgress} />
      <OverlayHUD progress={progress} onJumpTo={onJumpTo} reducedMotion={reducedMotion} />
      <div ref={scrollProxy} className="relative z-0" style={{ height: '600vh' }} aria-hidden />
    </div>
  )
}
