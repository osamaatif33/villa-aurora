import { useMemo } from 'react'
import { rooms, stages } from '../data/tourConfig'

interface OverlayHUDProps {
  progress: number
  onJumpTo: (progress: number) => void
  reducedMotion: boolean
}

export function OverlayHUD({ progress, onJumpTo, reducedMotion }: OverlayHUDProps) {
  const activeRoom = useMemo(() => {
    return (
      rooms.find((r) => progress >= r.progressStart && progress < r.progressEnd) ??
      rooms[rooms.length - 1]
    )
  }, [progress])

  const showTitle = progress < 0.08
  const showCTA = progress > 0.92
  const showRoomCard = progress >= 0.12 && progress <= 0.88

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col">
      <header className="pointer-events-auto flex items-center justify-between px-6 py-5 md:px-10">
        <div className="text-sm tracking-[0.25em] uppercase text-white/70">Villa Aurora</div>
        <button
          type="button"
          onClick={() => onJumpTo(1)}
          className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs tracking-wider text-white/80 backdrop-blur-md transition hover:bg-white/15"
        >
          تخطي الجولة
        </button>
      </header>

      <nav className="pointer-events-auto absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-8">
        {stages.map((s) => {
          const active = Math.abs(progress - s.progress) < 0.06
          return (
            <button key={s.id} type="button" onClick={() => onJumpTo(s.progress)} className="group flex items-center gap-3">
              <span
                className={`text-[11px] tracking-wide transition ${
                  active ? 'text-white' : 'text-white/40 group-hover:text-white/70'
                }`}
              >
                {s.label}
              </span>
              <span
                className={`h-2 w-2 rounded-full transition ${
                  active ? 'scale-125 bg-amber-300' : 'bg-white/30 group-hover:bg-white/60'
                }`}
              />
            </button>
          )
        })}
      </nav>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-amber-400/80 to-orange-300/80 transition-[width] duration-100"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {showTitle && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700 ${
            progress > 0.04 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <h1 className="text-center text-4xl font-light tracking-[0.15em] text-white md:text-6xl">
            VILLA AURORA
          </h1>
          <p className="mt-4 text-sm tracking-[0.35em] text-white/60 uppercase">جولة معمارية سينمائية</p>
          <div className="mt-12 flex flex-col items-center gap-2 opacity-70">
            <span className="text-[11px] tracking-widest text-white/50">مرّر للاستكشاف</span>
            <div className="h-10 w-[1px] animate-pulse bg-gradient-to-b from-white/60 to-transparent" />
          </div>
        </div>
      )}

      {showRoomCard && (
        <div
          className={`pointer-events-none absolute bottom-16 left-6 max-w-sm transition-all duration-500 md:left-10 ${
            reducedMotion ? '' : ''
          }`}
        >
          <div className="rounded-2xl border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
            <div className="mb-1 text-[10px] tracking-[0.3em] text-amber-300/80 uppercase">{activeRoom.id}</div>
            <h2 className="text-xl font-light text-white md:text-2xl">{activeRoom.nameAr}</h2>
            <p className="mt-1 text-xs text-white/50">{activeRoom.name}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-[12px] text-white/70">
              <div>
                <span className="block text-white/40">المساحة</span>
                {activeRoom.area}
              </div>
              <div>
                <span className="block text-white/40">ارتفاع السقف</span>
                {activeRoom.ceilingHeight}
              </div>
              <div className="col-span-2">
                <span className="block text-white/40">الخامات</span>
                {activeRoom.materials}
              </div>
              <div className="col-span-2">
                <span className="block text-white/40">الإضاءة</span>
                {activeRoom.lighting}
              </div>
            </div>
            <p className="mt-3 border-t border-white/10 pt-3 text-[12px] leading-relaxed text-white/55">
              {activeRoom.note}
            </p>
          </div>
        </div>
      )}

      {showCTA && (
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <h2 className="text-3xl font-light tracking-wide text-white md:text-5xl">صُمّمت لتُعاش</h2>
          <p className="mt-3 max-w-md text-center text-sm text-white/60">
            اكتشف إمكانيات التصميم المعماري الفاخر مع استشارة مخصصة لمشروعك
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              className="rounded-full bg-amber-400/90 px-8 py-3 text-sm font-medium tracking-wide text-black transition hover:bg-amber-300"
            >
              احجز استشارة معمارية
            </button>
            <button
              type="button"
              className="rounded-full border border-white/30 bg-white/5 px-8 py-3 text-sm tracking-wide text-white transition hover:bg-white/15"
            >
              اطلب ملف المشروع
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
