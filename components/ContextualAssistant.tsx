'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ContextualAssistantProps {
  learningData: any[]
  isActive: boolean
  onSuggestion: (data: any) => void
}

export default function ContextualAssistant({
  learningData,
  isActive,
  onSuggestion,
}: ContextualAssistantProps) {
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [proactiveAlerts, setProactiveAlerts] = useState<any[]>([])

  useEffect(() => {
    if (isActive) {
      generateSuggestions()
      checkProactiveAlerts()
    }
  }, [isActive, learningData])

  const generateSuggestions = () => {
    const newSuggestions = []
    const currentHour = new Date().getHours()

    // Time-based suggestions
    if (currentHour >= 9 && currentHour < 12) {
      newSuggestions.push({
        type: 'productivity',
        title: 'Morning Optimization',
        description: 'Peak productivity hours detected. Suggest prioritizing complex tasks.',
        action: 'Optimize Schedule',
      })
    }

    // Pattern-based suggestions
    const recentCommands = learningData.filter(d => d.type === 'command').slice(-5)
    if (recentCommands.length >= 3) {
      newSuggestions.push({
        type: 'automation',
        title: 'Workflow Pattern Detected',
        description: 'I can automate this recurring sequence for you.',
        action: 'Create Macro',
      })
    }

    // Learning-based suggestions
    if (learningData.length > 10 && learningData.length % 10 === 0) {
      newSuggestions.push({
        type: 'insight',
        title: 'Learning Milestone',
        description: `Processed ${learningData.length} interactions. Ready for advanced optimization.`,
        action: 'Review Insights',
      })
    }

    setSuggestions(newSuggestions)
  }

  const checkProactiveAlerts = () => {
    const alerts = []

    // System optimization alert
    alerts.push({
      type: 'optimization',
      message: 'Neural networks optimized based on usage patterns',
      priority: 'low',
      timestamp: Date.now(),
    })

    // Learning progress alert
    if (learningData.length > 5) {
      alerts.push({
        type: 'learning',
        message: 'Behavioral patterns recognized. Adapting response algorithms.',
        priority: 'medium',
        timestamp: Date.now(),
      })
    }

    setProactiveAlerts(alerts)
  }

  const handleSuggestionAction = (suggestion: any) => {
    onSuggestion({
      type: 'suggestion-accepted',
      suggestion: suggestion.title,
      timestamp: Date.now(),
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-jarvis-panel/80 backdrop-blur-lg rounded-2xl p-6 glow-box border border-jarvis-blue/30"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-jarvis-blue">Contextual Assistant</h2>
        {isActive && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            className="text-jarvis-blue"
          >
            ⚙️
          </motion.div>
        )}
      </div>

      {/* Proactive Alerts */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">PROACTIVE ALERTS</h3>
        <div className="space-y-2">
          <AnimatePresence>
            {proactiveAlerts.map((alert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`p-3 rounded-lg border-l-4 ${
                  alert.priority === 'high' ? 'border-red-500 bg-red-500/10' :
                  alert.priority === 'medium' ? 'border-yellow-500 bg-yellow-500/10' :
                  'border-jarvis-blue bg-jarvis-blue/10'
                }`}
              >
                <p className="text-sm text-gray-300">{alert.message}</p>
                <p className="text-xs text-gray-500 mt-1">{alert.type.toUpperCase()}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 mb-3">SMART SUGGESTIONS</h3>
        <div className="space-y-3">
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-r from-jarvis-blue/20 to-transparent rounded-lg p-4 border border-jarvis-blue/30"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-gray-200">{suggestion.title}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    suggestion.type === 'productivity' ? 'bg-green-500/30 text-green-300' :
                    suggestion.type === 'automation' ? 'bg-blue-500/30 text-blue-300' :
                    'bg-purple-500/30 text-purple-300'
                  }`}>
                    {suggestion.type}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-3">{suggestion.description}</p>
                <motion.button
                  onClick={() => handleSuggestionAction(suggestion)}
                  className="w-full bg-jarvis-blue/30 hover:bg-jarvis-blue/50 rounded py-2 text-xs font-semibold transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {suggestion.action}
                </motion.button>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-6 text-gray-500">
              <p className="text-sm">Analyzing context...</p>
              <p className="text-xs mt-2">Suggestions will appear as patterns emerge</p>
            </div>
          )}
        </div>
      </div>

      {/* Autonomous status */}
      <div className="mt-6 p-3 bg-black/40 rounded-lg border border-jarvis-blue/20">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Autonomous Mode</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-jarvis-blue font-semibold">
              {isActive ? 'ACTIVE' : 'STANDBY'}
            </span>
            <motion.div
              className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-400' : 'bg-gray-600'}`}
              animate={isActive ? { scale: [1, 1.3, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
