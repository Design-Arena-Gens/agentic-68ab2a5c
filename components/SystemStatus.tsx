'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface SystemStatusProps {
  isActive: boolean
  mode: 'idle' | 'active' | 'learning'
}

export default function SystemStatus({ isActive, mode }: SystemStatusProps) {
  const [cpuUsage, setCpuUsage] = useState(45)
  const [memoryUsage, setMemoryUsage] = useState(62)
  const [networkStatus, setNetworkStatus] = useState(98)
  const [learningProgress, setLearningProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isActive) {
        setCpuUsage(prev => Math.min(95, Math.max(30, prev + (Math.random() - 0.5) * 10)))
        setMemoryUsage(prev => Math.min(90, Math.max(40, prev + (Math.random() - 0.5) * 8)))
        setNetworkStatus(prev => Math.min(100, Math.max(85, prev + (Math.random() - 0.5) * 5)))
        setLearningProgress(prev => Math.min(100, prev + 0.5))
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive])

  const getStatusColor = (value: number) => {
    if (value > 80) return 'text-red-400'
    if (value > 60) return 'text-yellow-400'
    return 'text-green-400'
  }

  const systemMetrics = [
    { label: 'CPU', value: cpuUsage, unit: '%' },
    { label: 'Memory', value: memoryUsage, unit: '%' },
    { label: 'Network', value: networkStatus, unit: '%' },
    { label: 'Learning', value: learningProgress, unit: '%' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-jarvis-panel/80 backdrop-blur-lg rounded-2xl p-6 glow-box border border-jarvis-blue/30"
    >
      <h2 className="text-xl font-bold text-jarvis-blue mb-6">System Status</h2>

      {/* Mode indicator */}
      <div className="mb-6 p-4 bg-black/40 rounded-lg border border-jarvis-blue/20">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Mode:</span>
          <span className={`font-bold uppercase ${isActive ? 'text-jarvis-blue' : 'text-gray-500'}`}>
            {mode}
          </span>
        </div>
      </div>

      {/* System metrics */}
      <div className="space-y-4">
        {systemMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">{metric.label}</span>
              <span className={`text-sm font-bold ${getStatusColor(metric.value)}`}>
                {metric.value.toFixed(1)}{metric.unit}
              </span>
            </div>
            <div className="h-2 bg-black/40 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-jarvis-blue to-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: `${metric.value}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Status indicators */}
      <div className="mt-6 space-y-3">
        <StatusLine label="Neural Network" status="OPTIMAL" active={isActive} />
        <StatusLine label="Voice Recognition" status="ACTIVE" active={isActive} />
        <StatusLine label="Learning Module" status="RUNNING" active={isActive} />
        <StatusLine label="Security Protocols" status="ENABLED" active={true} />
      </div>

      {/* Uptime */}
      <div className="mt-6 pt-4 border-t border-jarvis-blue/20">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Uptime</span>
          <span className="text-jarvis-blue font-mono">
            {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

function StatusLine({ label, status, active }: { label: string; status: string; active: boolean }) {
  return (
    <div className="flex items-center justify-between p-2 bg-black/20 rounded">
      <span className="text-sm text-gray-400">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`text-xs font-bold ${active ? 'text-green-400' : 'text-gray-600'}`}>
          {status}
        </span>
        <motion.div
          className={`w-2 h-2 rounded-full ${active ? 'bg-green-400' : 'bg-gray-600'}`}
          animate={active ? { opacity: [1, 0.3, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </div>
    </div>
  )
}
