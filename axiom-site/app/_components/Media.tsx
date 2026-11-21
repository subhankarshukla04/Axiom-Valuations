'use client'
import { useEffect, useState } from 'react'

type Props = { name: string; alt: string; stillOnMobile?: boolean }

export function Media({ name, alt, stillOnMobile = false }: Props) {
  const [failed, setFailed] = useState(false)
  const [wide, setWide] = useState(!stillOnMobile)
  useEffect(() => {
    if (!stillOnMobile) return
    const mq = window.matchMedia('(min-width: 640px)')
    const sync = () => setWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [stillOnMobile])
  const poster = `/media/${name}.jpg`
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface2">
      {failed || !wide ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt={alt} className="h-full w-full object-cover object-top" />
      ) : (
        <video
          className="h-full w-full object-cover object-top"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          poster={poster}
          aria-label={alt}
          onError={() => setFailed(true)}
        >
          <source src={`/media/${name}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
    </div>
  )
}
