'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

interface LearningModuleProps {
  learningData: any[]
  onUpdate: (data: any) => void
  userPreferences: any
  onPreferencesUpdate: (prefs: any) => void
}

export default function LearningModule({
  learningData,
  onUpdate,
  userPreferences,
  onPreferencesUpdate,
}: LearningModuleProps) {
  const [insights, setInsights] = useState<string[]>([])
  const [autonomousActions, setAutonomousActions] = useState<any[]>([])

  useEffect(() => {
    // Analyze learning data for insights
    if (learningData.length > 0) {
      generateInsights()
      performAutonomousLearning()
    }
  }, [learningData])

  const generateInsights = () => {
    const commandFrequency: { [key: string]: number } = {}
    const timePatterns: { [key: string]: number } = {}

    learningData.forEach(data => {
      if (data.type === 'command') {
        const cmd = data.command.split(' ')[0].toLowerCase()
        commandFrequency[cmd] = (commandFrequency[cmd] || 0) + 1

        const hour = new Date(data.context?.time || Date.now()).getHours()
        timePatterns[hour] = (timePatterns[hour] || 0) + 1
      }
    })

    const newInsights = []

    // Most used commands
    const topCommands = Object.entries(commandFrequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)

    if (topCommands.length > 0) {
      newInsights.push(
        `Most frequent commands: ${topCommands.map(([cmd]) => cmd).join(', ')}`
      )
    }

    // Peak usage times
    const peakHour = Object.entries(timePatterns)
      .sort(([, a], [, b]) => b - a)[0]

    if (peakHour) {
      newInsights.push(
        `Peak usage detected at ${peakHour[0]}:00 - optimizing for this timeframe`
      )
    }

    // Learning rate
    const recentLearning = learningData.filter(
      d => Date.now() - d.timestamp < 3600000
    ).length

    if (recentLearning > 0) {
      newInsights.push(
        `Absorbed ${recentLearning} new patterns in the last hour`
      )
    }

    setInsights(newInsights)
  }

  const performAutonomousLearning = () => {
    const actions = []

    // Pattern recognition
    const commandPatterns = learningData.filter(d => d.type === 'command')
    if (commandPatterns.length >= 3) {
      const recentCommands = commandPatterns.slice(-3).map(d => d.command)
      actions.push({
        type: 'pattern',
        description: 'Recognized command sequence pattern',
        action: 'Created shortcut macro',
        commands: recentCommands,
        timestamp: Date.now(),
      })
    }

    // Preference learning
    const tasks = learningData.filter(d => d.type === 'task')
    if (tasks.length > 0) {
      actions.push({
        type: 'preference',
        description: 'Learned task management style',
        action: 'Auto-organizing future tasks',
        timestamp: Date.now(),
      })
    }

    // Context awareness
    const currentHour = new Date().getHours()
    if (currentHour >= 9 && currentHour <= 17) {
      actions.push({
        type: 'context',
        description: 'Work hours detected',
        action: 'Activated productivity mode',
        timestamp: Date.now(),
      })
    }

    setAutonomousActions(actions)
  }

  const handleManualLearning = () => {
    onUpdate({
      type: 'manual-training',
      description: 'User initiated learning session',
      timestamp: Date.now(),
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-jarvis-panel/80 backdrop-blur-lg rounded-2xl p-6 glow-box border border-jarvis-blue/30"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-jarvis-blue">Autonomous Learning</h2>
        <motion.div
          className="w-3 h-3 bg-jarvis-blue rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </div>

      {/* Learning stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-black/40 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-jarvis-blue">{learningData.length}</div>
          <div className="text-xs text-gray-400 mt-1">Patterns Learned</div>
        </div>
        <div className="bg-black/40 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-400">{autonomousActions.length}</div>
          <div className="text-xs text-gray-400 mt-1">Auto Actions</div>
        </div>
        <div className="bg-black/40 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">{insights.length}</div>
          <div className="text-xs text-gray-400 mt-1">Insights</div>
        </div>
      </div>

      {/* Insights */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">AI INSIGHTS</h3>
        <div className="space-y-2">
          {insights.length > 0 ? (
            insights.map((insight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-black/40 rounded p-3 border-l-2 border-jarvis-blue"
              >
                <p className="text-sm text-gray-300">{insight}</p>
              </motion.div>
            ))
          ) : (
            <p className="text-sm text-gray-500 italic">Gathering data for analysis...</p>
          )}
        </div>
      </div>

      {/* Autonomous actions */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">AUTONOMOUS ACTIONS</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {autonomousActions.length > 0 ? (
            autonomousActions.map((action, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-r from-jarvis-blue/10 to-transparent rounded p-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-1.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-300">{action.description}</p>
                    <p className="text-xs text-jarvis-blue mt-1">{action.action}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(action.timestamp, 'HH:mm:ss')}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-sm text-gray-500 italic">No autonomous actions yet</p>
          )}
        </div>
      </div>

      {/* Learning controls */}
      <div className="flex gap-3">
        <motion.button
          onClick={handleManualLearning}
          className="flex-1 bg-jarvis-blue/20 hover:bg-jarvis-blue/30 border border-jarvis-blue rounded-lg py-2 text-sm font-semibold transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Train Manually
        </motion.button>
        <motion.button
          onClick={() => {
            localStorage.removeItem('jarvis-learning-data')
            window.location.reload()
          }}
          className="flex-1 bg-red-500/20 hover:bg-red-500/30 border border-red-500 rounded-lg py-2 text-sm font-semibold transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Reset Learning
        </motion.button>
      </div>

      <div className="mt-4 p-3 bg-jarvis-blue/10 rounded-lg border border-jarvis-blue/30">
        <p className="text-xs text-gray-400">
          <span className="text-jarvis-blue font-semibold">Autonomous Mode:</span> J.A.R.V.I.S
          continuously learns from your interactions, adapting responses and optimizing
          operations without manual intervention.
        </p>
      </div>
    </motion.div>
  )
}
