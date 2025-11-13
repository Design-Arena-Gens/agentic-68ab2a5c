'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import VoiceInterface from '@/components/VoiceInterface'
import SystemStatus from '@/components/SystemStatus'
import LearningModule from '@/components/LearningModule'
import CommandHistory from '@/components/CommandHistory'
import ContextualAssistant from '@/components/ContextualAssistant'
import HUDOverlay from '@/components/HUDOverlay'

export default function Home() {
  const [isActive, setIsActive] = useState(false)
  const [userPreferences, setUserPreferences] = useState<any>({})
  const [learningData, setLearningData] = useState<any[]>([])
  const [systemMode, setSystemMode] = useState<'idle' | 'active' | 'learning'>('idle')

  useEffect(() => {
    // Load learned preferences from localStorage
    const stored = localStorage.getItem('jarvis-learning-data')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setLearningData(parsed)
      } catch (e) {
        console.error('Failed to load learning data', e)
      }
    }

    // Load user preferences
    const prefs = localStorage.getItem('jarvis-preferences')
    if (prefs) {
      try {
        setUserPreferences(JSON.parse(prefs))
      } catch (e) {
        console.error('Failed to load preferences', e)
      }
    }
  }, [])

  const handleActivation = () => {
    setIsActive(!isActive)
    setSystemMode(isActive ? 'idle' : 'active')
  }

  const handleLearning = (data: any) => {
    const newLearningData = [...learningData, { ...data, timestamp: Date.now() }]
    setLearningData(newLearningData)
    localStorage.setItem('jarvis-learning-data', JSON.stringify(newLearningData))
  }

  return (
    <main className="min-h-screen relative circuit-bg overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="scan-line absolute inset-0 w-full h-full opacity-20"></div>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-jarvis-blue rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <HUDOverlay isActive={isActive} systemMode={systemMode} />

      <div className="container mx-auto px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold mb-4 hologram-text tracking-wider">
            J.A.R.V.I.S
          </h1>
          <p className="text-jarvis-blue text-xl">
            Just A Rather Very Intelligent System
          </p>
          <p className="text-gray-400 mt-2">
            Autonomous AI Assistant with Self-Learning Capabilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <VoiceInterface
              isActive={isActive}
              onActivate={handleActivation}
              onLearning={handleLearning}
              learningData={learningData}
              userPreferences={userPreferences}
            />
          </div>

          <div className="space-y-6">
            <SystemStatus isActive={isActive} mode={systemMode} />
            <ContextualAssistant
              learningData={learningData}
              isActive={isActive}
              onSuggestion={handleLearning}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LearningModule
            learningData={learningData}
            onUpdate={handleLearning}
            userPreferences={userPreferences}
            onPreferencesUpdate={setUserPreferences}
          />
          <CommandHistory learningData={learningData} />
        </div>
      </div>
    </main>
  )
}
