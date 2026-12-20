'use client'

import { m } from 'motion/react'
import { ReactNode } from 'react'

interface MotionWrapperProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function MotionWrapper({
  children,
  delay = 0,
  className,
}: MotionWrapperProps) {
  return (
    // Slide only, no fade: an opacity-0 start is server-rendered too, so
    // everything inside stayed invisible until hydration and Lighthouse
    // measured ~2 s of LCP render delay on the service pages. A transform
    // still animates but the text paints on first render.
    <m.div
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </m.div>
  )
}
