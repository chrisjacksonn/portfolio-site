import React, { useEffect, useRef } from 'react'

// A muted, looping clip that shows a poster frame until it scrolls into view,
// then downloads and plays. It pauses again when scrolled away.
const LazyVideo = ({ src, poster, style }) => {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const play = () => {
      const started = video.play()
      if (started && started.catch) started.catch(() => {})
    }

    if (!('IntersectionObserver' in window)) {
      play()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play()
        else video.pause()
      },
      { rootMargin: '200px' }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video ref={ref} loop muted playsInline preload="none" poster={poster} style={style}>
      <source src={src} type="video/mp4" />
    </video>
  )
}

export default LazyVideo
