import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Scene3D } from './components/Scene3D'
import { OverlayHUD } from './components/OverlayHUD'
import { Loader } from './components/Loader'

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

  // Deep link straight to a stop, e.g. /#p=0.62 (used for review screenshots).
  useEffect(() => {
    const match = window.location.hash.match(/p=([0-9.]+)/)
    if (!match) return
    const target = Math.max(0, Math.min(1, parseFloat(match[1])))
    const id = window.setTimeout(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      window.scrollTo({ top: target * max, behavior: 'auto' })
      ScrollTrigger.refresh()
    }, 300)
    return () => window.clearTimeout(id)
  }, [])

  // Review hook: lets a screenshot script pin an exact tour stop.
  useEffect(() => {
    ;(window as any).__setProgress = (p: number) => {
      scrollProgress.current = p
      setProgress(p)
    }
  }, [])

  const onJumpTo = useCallback(
    (target: number) => {
      const el = scrollProxy.current
      if (!el) return
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const y = Math.max(0, Math.min(1, target)) * maxScroll
      window.scrollTo({
        top: y,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [reducedMotion],
  )

  return (
    <div className="relative">
      <Scene3D scrollProgress={scrollProgress} />
      <OverlayHUD progress={progress} onJumpTo={onJumpTo} reducedMotion={reducedMotion} />
      <div ref={scrollProxy} className="relative z-0" style={{ height: '600vh' }} aria-hidden />
      <Loader />
    </div>
  )
}
