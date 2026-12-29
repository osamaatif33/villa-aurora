import { useAssetProgress } from '../lib/useAssetReady'

export function Loader() {
  const { ready, progress } = useAssetProgress()
  if (typeof window !== 'undefined') (window as any).__villaReady = ready
  const pct = Math.round(progress * 100)

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#15141a] transition-opacity duration-700 ${
        ready ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="text-xs tracking-[0.4em] text-white/50 uppercase">Villa Aurora</div>
        <div className="h-[2px] w-56 overflow-hidden rounded bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-amber-300 to-orange-400 transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="text-sm tabular-nums tracking-widest text-white/70">
          {pct}% — جاري تحميل الموديل والأثاث
        </div>
      </div>
    </div>
  )
}
