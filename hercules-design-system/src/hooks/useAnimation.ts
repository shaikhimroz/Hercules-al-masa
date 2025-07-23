import { useState, useEffect, useRef } from 'react'

interface UseAnimationOptions {
  duration?: number
  easing?: string
  loop?: boolean
  autoStart?: boolean
}

interface UseAnimationReturn {
  isAnimating: boolean
  progress: number
  start: () => void
  stop: () => void
  reset: () => void
  pause: () => void
  resume: () => void
}

export function useAnimation({
  duration = 1000,
  easing = 'ease-in-out',
  loop = false,
  autoStart = false
}: UseAnimationOptions = {}): UseAnimationReturn {
  const [isAnimating, setIsAnimating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  
  const startTimeRef = useRef<number | null>(null)
  const pausedTimeRef = useRef<number>(0)
  const animationFrameRef = useRef<number | null>(null)

  const easingFunctions = {
    linear: (t: number) => t,
    'ease-in': (t: number) => t * t,
    'ease-out': (t: number) => t * (2 - t),
    'ease-in-out': (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    'bounce': (t: number) => {
      if (t < 1 / 2.75) {
        return 7.5625 * t * t
      } else if (t < 2 / 2.75) {
        return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75
      } else if (t < 2.5 / 2.75) {
        return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375
      } else {
        return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375
      }
    }
  }

  const easingFunction = easingFunctions[easing as keyof typeof easingFunctions] || easingFunctions.linear

  const animate = (currentTime: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = currentTime
    }

    if (isPaused) {
      animationFrameRef.current = requestAnimationFrame(animate)
      return
    }

    const elapsed = currentTime - startTimeRef.current - pausedTimeRef.current
    const rawProgress = Math.min(elapsed / duration, 1)
    const easedProgress = easingFunction(rawProgress)

    setProgress(easedProgress)

    if (rawProgress < 1) {
      animationFrameRef.current = requestAnimationFrame(animate)
    } else {
      if (loop) {
        startTimeRef.current = null
        pausedTimeRef.current = 0
        setProgress(0)
        animationFrameRef.current = requestAnimationFrame(animate)
      } else {
        setIsAnimating(false)
        setProgress(1)
      }
    }
  }

  const start = () => {
    if (isAnimating && !isPaused) return
    
    setIsAnimating(true)
    setIsPaused(false)
    startTimeRef.current = null
    pausedTimeRef.current = 0
    setProgress(0)
    animationFrameRef.current = requestAnimationFrame(animate)
  }

  const stop = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
    setIsAnimating(false)
    setIsPaused(false)
    startTimeRef.current = null
    pausedTimeRef.current = 0
    setProgress(0)
  }

  const reset = () => {
    stop()
    setProgress(0)
  }

  const pause = () => {
    if (!isAnimating || isPaused) return
    setIsPaused(true)
  }

  const resume = () => {
    if (!isAnimating || !isPaused) return
    setIsPaused(false)
    if (startTimeRef.current) {
      pausedTimeRef.current += performance.now() - startTimeRef.current
    }
  }

  useEffect(() => {
    if (autoStart) {
      start()
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [autoStart])

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return {
    isAnimating,
    progress,
    start,
    stop,
    reset,
    pause,
    resume
  }
}