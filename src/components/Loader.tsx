import { Html, useProgress } from '@react-three/drei'

export function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-amber-400" />
        <p className="text-sm tracking-widest text-white/70">{progress.toFixed(0)}%</p>
      </div>
    </Html>
  )
}
