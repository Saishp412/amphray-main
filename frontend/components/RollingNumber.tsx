'use client'

import { useState, useEffect, useRef } from 'react'

interface RollingNumberProps {
  target: number
  suffix?: string
  prefix?: string
  duration?: number
  restartDelay?: number
  useGrouping?: boolean
}

export default function RollingNumber({
  target,
  suffix = '',
  prefix = '',
  duration = 2000,
  restartDelay = 30000,
  useGrouping = false
}: RollingNumberProps) {
  const [count, setCount] = useState(0)
  const startTimeRef = useRef<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    let animationFrameId: number
    let timeoutId: NodeJS.Timeout

    const startAnimation = () => {
      startTimeRef.current = null
      setIsAnimating(true)
      requestAnimationFrame(animate)
    }

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1)
      
      // Easing function for smoother start/end
      const easeOutQuad = (t: number) => t * (2 - t)
      const easedProgress = easeOutQuad(progress)
      
      setCount(Math.floor(easedProgress * target))

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        setIsAnimating(false)
        // Animation finished at target, schedule restart
        timeoutId = setTimeout(() => {
          setCount(0)
          startAnimation()
        }, restartDelay)
      }
    }

    startAnimation()

    return () => {
      cancelAnimationFrame(animationFrameId)
      clearTimeout(timeoutId)
    }
  }, [target, duration, restartDelay])

  return (
    <span>
      {prefix}{useGrouping ? count.toLocaleString() : count}{suffix}
    </span>
  )
}
