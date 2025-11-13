'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

interface CommandHistoryProps {
  learningData: any[]
}

export default function CommandHistory({ learningData }: CommandHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'command' | 'task' | 'preference'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredData = learningData.filter(data => {
    const matchesFilter = filter === 'all' || data.type === filter
    const matchesSearch = !searchTerm ||
      JSON.stringify(data).toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-jarvis-panel/80 backdrop-blur-lg rounded-2xl p-6 glow-box border border-jarvis-blue/30"
    >
      <h2 className="text-xl font-bold text-jarvis-blue mb-6">Command History</h2>

      {/* Filters */}
      <div className="mb-4 space-y-3">
        <div className="flex gap-2">
          {['all', 'command', 'task', 'preference'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                filter === f
                  ? 'bg-jarvis-blue text-black'
                  : 'bg-black/40 text-gray-400 hover:bg-black/60'
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search history..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-black/40 border border-jarvis-blue/30 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-jarvis-blue"
        />
      </div>

      {/* History list */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredData.length > 0 ? (
          filteredData.slice().reverse().map((data, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-black/40 rounded-lg p-3 border-l-2 border-jarvis-blue/50 hover:bg-black/60 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      data.type === 'command' ? 'bg-blue-500/30 text-blue-300' :
                      data.type === 'task' ? 'bg-green-500/30 text-green-300' :
                      'bg-purple-500/30 text-purple-300'
                    }`}>
                      {data.type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {data.timestamp && format(data.timestamp, 'MMM dd, HH:mm:ss')}
                    </span>
                  </div>

                  {data.command && (
                    <p className="text-sm text-gray-300 mb-1">{data.command}</p>
                  )}

                  {data.task && (
                    <p className="text-sm text-gray-300 mb-1">Task: {data.task}</p>
                  )}

                  {data.preference && (
                    <p className="text-sm text-gray-300 mb-1">Preference: {data.preference}</p>
                  )}

                  {data.context && (
                    <div className="text-xs text-gray-500 mt-2">
                      {data.context.previousCommands && (
                        <div>Context: {data.context.previousCommands.slice(-2).join(' → ')}</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No history found</p>
            <p className="text-xs mt-2">Start interacting with J.A.R.V.I.S to build history</p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="mt-4 pt-4 border-t border-jarvis-blue/20">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-xs text-gray-400">Total</div>
            <div className="text-lg font-bold text-jarvis-blue">{learningData.length}</div>
          </div>
          <div>
            <div className="text-xs text-gray-400">Commands</div>
            <div className="text-lg font-bold text-blue-400">
              {learningData.filter(d => d.type === 'command').length}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-400">Tasks</div>
            <div className="text-lg font-bold text-green-400">
              {learningData.filter(d => d.type === 'task').length}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
