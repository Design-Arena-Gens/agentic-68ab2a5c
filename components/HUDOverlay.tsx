'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface HUDOverlayProps {
  isActive: boolean
  systemMode: string
}

export default function HUDOverlay({ isActive, systemMode }: HUDOverlayProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Corner brackets */}
      <div className="absolute top-4 left-4 w-20 h-20 border-l-2 border-t-2 border-jarvis-blue/40" />
      <div className="absolute top-4 right-4 w-20 h-20 border-r-2 border-t-2 border-jarvis-blue/40" />
      <div className="absolute bottom-4 left-4 w-20 h-20 border-l-2 border-b-2 border-jarvis-blue/40" />
      <div className="absolute bottom-4 right-4 w-20 h-20 border-r-2 border-b-2 border-jarvis-blue/40" />

      {/* Top HUD */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center gap-4 text-jarvis-blue text-sm font-mono">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex items-center gap-2"
        >
          <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-400' : 'bg-gray-600'}`} />
          <span>{systemMode.toUpperCase()}</span>
        </motion.div>
        <span>|</span>
        <span>{time.toLocaleTimeString()}</span>
      </div>

      {/* Side panels */}
      {isActive && (
        <>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.3, x: 0 }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-jarvis-blue/30 text-xs font-mono"
          >
            <div className="space-y-1">
              <div>└ NEURAL NET: ACTIVE</div>
              <div>└ LEARNING: ENABLED</div>
              <div>└ VOICE: READY</div>
              <div>└ SECURITY: MAX</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 0.3, x: 0 }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-jarvis-blue/30 text-xs font-mono text-right"
          >
            <div className="space-y-1">
              <div>PWR: 100% ┘</div>
              <div>CPU: OPTIMAL ┘</div>
              <div>MEM: STABLE ┘</div>
              <div>NET: CONNECTED ┘</div>
            </div>
          </motion.div>
        </>
      )}

      {/* Bottom status bar */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-jarvis-blue/50 text-xs font-mono">
        J.A.R.V.I.S v4.0 | AUTONOMOUS LEARNING ENABLED
      </div>
    </div>
  )
}
