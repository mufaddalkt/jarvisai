import { useEffect, useRef, useState } from 'react'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260729_102822_0e6c87e8-c141-4744-bf32-ad30db296371.mp4'

export function ScrollVideo() {
  const [hasFirstFrame, setHasFirstFrame] = useState(false)
  const [framesReady, setFramesReady] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cachedFramesRef = useRef<ImageBitmap[]>([])

  const progressRef = useRef(0)
  const smoothedProgressRef = useRef(0)
  const isCancelledRef = useRef(false)

  // Scroll tracking and lerp loop
  useEffect(() => {
    isCancelledRef.current = false

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight
      const innerHeight = window.innerHeight
      const maxScroll = Math.max(1, scrollHeight - innerHeight)
      const rawProgress = scrollY / maxScroll
      progressRef.current = Math.min(1, Math.max(0, rawProgress))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    let animationFrameId: number

    const renderLoop = () => {
      // Lerp smoothing: smoothed += (target - smoothed) * 0.12
      smoothedProgressRef.current += (progressRef.current - smoothedProgressRef.current) * 0.12

      const canvas = canvasRef.current
      const video = videoRef.current
      const cachedFrames = cachedFramesRef.current

      if (canvas) {
        const ctx = canvas.getContext('2d', { alpha: false })
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          const displayWidth = window.innerWidth
          const displayHeight = window.innerHeight
          const targetW = Math.floor(displayWidth * dpr)
          const targetH = Math.floor(displayHeight * dpr)

          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW
            canvas.height = targetH
          }

          if (cachedFrames.length > 0) {
            const frameIdx = Math.min(
              cachedFrames.length - 1,
              Math.max(0, Math.round(smoothedProgressRef.current * (cachedFrames.length - 1)))
            )
            const frame = cachedFrames[frameIdx]
            if (frame) {
              const frameW = frame.width
              const frameH = frame.height
              const scale = Math.max(canvas.width / frameW, canvas.height / frameH)
              const drawW = frameW * scale
              const drawH = frameH * scale
              const dx = (canvas.width - drawW) / 2
              const dy = (canvas.height - drawH) / 2

              ctx.drawImage(frame, dx, dy, drawW, drawH)
            }
          }
        }
      }

      // Fallback video seeking when frames are not ready
      if (video && video.duration && (!cachedFrames.length || !framesReady)) {
        const targetTime = smoothedProgressRef.current * (video.duration - 0.05)
        if (Math.abs(video.currentTime - targetTime) > 0.04 && !video.seeking) {
          video.currentTime = targetTime
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop)
    }

    animationFrameId = requestAnimationFrame(renderLoop)

    return () => {
      isCancelledRef.current = true
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [framesReady])

  // Visible video first-frame & readiness handler
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedData = () => {
      video.currentTime = 0
      setHasFirstFrame(true)
    }

    const handleSeeked = () => {
      setHasFirstFrame(true)
    }

    video.addEventListener('loadeddata', handleLoadedData)
    video.addEventListener('seeked', handleSeeked)

    if (video.readyState >= 2) {
      setHasFirstFrame(true)
    }

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData)
      video.removeEventListener('seeked', handleSeeked)
    }
  }, [])

  // Offscreen frame extraction (Frame Cache path)
  useEffect(() => {
    let offscreenVideo: HTMLVideoElement | null = document.createElement('video')
    offscreenVideo.crossOrigin = 'anonymous'
    offscreenVideo.src = VIDEO_URL
    offscreenVideo.muted = true
    offscreenVideo.playsInline = true
    offscreenVideo.preload = 'auto'

    let isAborted = false

    const extractFrames = async () => {
      if (!offscreenVideo) return

      try {
        await new Promise<void>((resolve, reject) => {
          if (!offscreenVideo) return reject()
          if (offscreenVideo.readyState >= 1) return resolve()
          offscreenVideo.onloadedmetadata = () => resolve()
          offscreenVideo.onerror = (e) => reject(e)
        })

        // Yield 300ms after metadata/data
        await new Promise((r) => setTimeout(r, 300))
        if (isAborted || !offscreenVideo) return

        const duration = offscreenVideo.duration || 5
        const totalFrames = Math.max(24, Math.min(90, Math.round(duration * 12)))
        const offscreenCanvas = document.createElement('canvas')
        const offscreenCtx = offscreenCanvas.getContext('2d', { willReadFrequently: true })

        const maxWidth = 960
        const videoWidth = offscreenVideo.videoWidth || 1920
        const videoHeight = offscreenVideo.videoHeight || 1080
        const scale = Math.min(1, maxWidth / videoWidth)
        offscreenCanvas.width = Math.floor(videoWidth * scale)
        offscreenCanvas.height = Math.floor(videoHeight * scale)

        const extractedBitmaps: ImageBitmap[] = []

        for (let i = 0; i < totalFrames; i++) {
          if (isAborted || !offscreenVideo) return

          const seekTime = (i / (totalFrames - 1)) * Math.max(0, duration - 0.05)
          offscreenVideo.currentTime = seekTime

          await new Promise<void>((resolve) => {
            if (!offscreenVideo) return resolve()
            const onSeeked = () => {
              offscreenVideo?.removeEventListener('seeked', onSeeked)
              resolve()
            }
            offscreenVideo.addEventListener('seeked', onSeeked, { once: true })
          })

          if (isAborted || !offscreenVideo || !offscreenCtx) return

          offscreenCtx.drawImage(offscreenVideo, 0, 0, offscreenCanvas.width, offscreenCanvas.height)
          
          try {
            const bitmap = await createImageBitmap(offscreenCanvas)
            extractedBitmaps.push(bitmap)
          } catch (bitmapErr) {
            console.warn('Canvas bitmap extraction unavailable, using video seek fallback:', bitmapErr)
            return
          }
        }

        if (!isAborted && extractedBitmaps.length > 0) {
          cachedFramesRef.current = extractedBitmaps
          setFramesReady(true)
        }
      } catch (err) {
        console.warn('Frame cache extraction skipped:', err)
      } finally {
        if (offscreenVideo) {
          offscreenVideo.src = ''
          offscreenVideo = null
        }
      }
    }

    extractFrames()

    return () => {
      isAborted = true
      if (offscreenVideo) {
        offscreenVideo.src = ''
        offscreenVideo = null
      }
      cachedFramesRef.current.forEach((bitmap) => bitmap.close?.())
      cachedFramesRef.current = []
    }
  }, [])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#0a0a0a]">
      {/* 1. Poster layer (fades out once video has first frame or canvas ready) */}
      <div
        className={`absolute inset-0 bg-[#0a0a0a] transition-opacity duration-500 ${
          hasFirstFrame || framesReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
          <div className="w-full h-full bg-radial from-neutral-800/30 to-[#0a0a0a]" />
        </div>
      </div>

      {/* 2. Video layer (visible while video has a frame and canvas frame-cache is not ready) */}
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          hasFirstFrame && !framesReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 3. Canvas layer (draws scrubbed frames; fades in when ready) */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          framesReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
