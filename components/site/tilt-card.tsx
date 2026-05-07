"use client"

import { cn } from "@/lib/utils"
import type React from "react"
import { useRef } from "react"

type TiltCardProps = {
  className?: string
  innerClassName?: string
  children: React.ReactNode
  intensity?: number
  glare?: boolean
}

export function TiltCard({
  className,
  innerClassName,
  children,
  intensity = 6,
  glare = true,
}: TiltCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current
    const inner = innerRef.current
    if (!el || !inner) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - y) * intensity
    const ry = (x - 0.5) * intensity
    inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, oklch(1 0 0 / 0.35), transparent 45%)`
    }
  }

  const onLeave = () => {
    const inner = innerRef.current
    if (inner) inner.style.transform = "rotateX(0) rotateY(0)"
    if (glareRef.current) glareRef.current.style.background = "transparent"
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn("tilt-wrap", className)}
    >
      <div
        ref={innerRef}
        className={cn("tilt-inner relative", innerClassName)}
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
          />
        )}
      </div>
    </div>
  )
}
