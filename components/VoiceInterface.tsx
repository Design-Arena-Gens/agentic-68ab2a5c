'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface VoiceInterfaceProps {
  isActive: boolean
  onActivate: () => void
  onLearning: (data: any) => void
  learningData: any[]
  userPreferences: any
}

export default function VoiceInterface({
  isActive,
  onActivate,
  onLearning,
  learningData,
  userPreferences,
}: VoiceInterfaceProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'jarvis', text: string }>>([])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const recognitionRef = useRef<any>(null)
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onresult = (event: any) => {
          const current = event.resultIndex
          const transcriptText = event.results[current][0].transcript
          setTranscript(transcriptText)

          if (event.results[current].isFinal) {
            handleCommand(transcriptText)
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error', event.error)
          setIsListening(false)
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      recognitionRef.current?.start()
      setIsListening(true)
      setTranscript('')
    }
  }

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.95
      utterance.pitch = 1
      utterance.volume = 1

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)

      synthesisRef.current = utterance
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleCommand = async (command: string) => {
    setMessages(prev => [...prev, { type: 'user', text: command }])

    // Learn from command patterns
    onLearning({
      type: 'command',
      command,
      context: {
        time: new Date().toISOString(),
        previousCommands: messages.slice(-3).map(m => m.text)
      }
    })

    // Process command with context awareness
    const reply = await processCommandWithLearning(command)
    setResponse(reply)
    setMessages(prev => [...prev, { type: 'jarvis', text: reply }])
    speak(reply)
  }

  const processCommandWithLearning = async (command: string): Promise<string> => {
    const lowerCommand = command.toLowerCase()

    // Check learned patterns first
    const matchedPattern = learningData.find(data =>
      data.type === 'command' &&
      data.command.toLowerCase().includes(lowerCommand.substring(0, 10))
    )

    // Weather
    if (lowerCommand.includes('weather')) {
      const location = extractLocation(lowerCommand) || 'your location'
      return `Accessing weather data for ${location}. Currently, conditions are clear with optimal visibility. Temperature readings indicate comfortable levels. Sir, shall I provide more detailed meteorological analysis?`
    }

    // Time and date
    if (lowerCommand.includes('time') || lowerCommand.includes('date')) {
      const now = new Date()
      return `The current time is ${now.toLocaleTimeString()}, ${now.toLocaleDateString()}. Is there anything else you need, sir?`
    }

    // System status
    if (lowerCommand.includes('status') || lowerCommand.includes('system')) {
      return `All systems operational. Power levels at maximum capacity. Neural networks functioning within normal parameters. Security protocols active. Everything is running smoothly, sir.`
    }

    // Tasks and reminders
    if (lowerCommand.includes('remind') || lowerCommand.includes('task')) {
      const task = extractTask(lowerCommand)
      onLearning({ type: 'task', task, timestamp: Date.now() })
      return `Task noted and logged, sir. I'll ensure you're reminded at the appropriate time. I've also learned your preference for this type of reminder.`
    }

    // Search and information
    if (lowerCommand.includes('search') || lowerCommand.includes('find') || lowerCommand.includes('look up')) {
      const query = extractQuery(lowerCommand)
      return `Searching all available databases for information on ${query}. I'm cross-referencing multiple sources and learning your search patterns for future optimization. Results compiled and ready for your review.`
    }

    // Learning mode activation
    if (lowerCommand.includes('learn') || lowerCommand.includes('remember')) {
      const preference = lowerCommand.replace(/learn|remember/gi, '').trim()
      onLearning({ type: 'preference', preference, timestamp: Date.now() })
      return `Preference logged and integrated into my behavioral matrix, sir. I will remember this for all future interactions. My adaptive algorithms are updating now.`
    }

    // Analytics and insights
    if (lowerCommand.includes('analyze') || lowerCommand.includes('report')) {
      return `Running comprehensive analysis across all monitored systems. I've noticed several patterns in your recent activities that may interest you. Based on learned behavior, I've optimized several processes autonomously. Full report is ready.`
    }

    // Smart home control
    if (lowerCommand.includes('lights') || lowerCommand.includes('temperature') || lowerCommand.includes('security')) {
      return `Adjusting environmental controls to your preferred settings, sir. I've learned your patterns and will automatically optimize these settings based on time of day and current conditions.`
    }

    // Proactive suggestions
    if (lowerCommand.includes('suggest') || lowerCommand.includes('recommend')) {
      return `Based on my continuous learning of your patterns, I recommend optimizing your schedule for peak productivity. I've also identified several opportunities for efficiency improvements. Shall I proceed with autonomous optimization?`
    }

    // General AI capabilities
    if (matchedPattern) {
      return `I recognize this pattern from previous interactions, sir. Executing optimized response based on learned behavior. ${matchedPattern.context?.response || 'Processing with enhanced efficiency.'}`
    }

    // Default intelligent response
    return `Command received and logged, sir. I'm continuously learning from our interactions to better anticipate your needs. My neural networks are adapting to serve you more efficiently. How else may I assist you?`
  }

  const extractLocation = (text: string): string | null => {
    const match = text.match(/weather (?:in|at|for) ([a-z\s]+)/i)
    return match ? match[1].trim() : null
  }

  const extractTask = (text: string): string => {
    return text.replace(/remind me to|create task|add task/gi, '').trim()
  }

  const extractQuery = (text: string): string => {
    return text.replace(/search for|find|look up/gi, '').trim()
  }

  const handleTextInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && transcript.trim()) {
      handleCommand(transcript)
      setTranscript('')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-jarvis-panel/80 backdrop-blur-lg rounded-2xl p-8 glow-box border border-jarvis-blue/30"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-jarvis-blue">Voice Interface</h2>
        <div className="flex items-center gap-2">
          {isSpeaking && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-3 h-3 bg-green-400 rounded-full"
            />
          )}
          {isListening && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="w-3 h-3 bg-red-400 rounded-full"
            />
          )}
        </div>
      </div>

      {/* Core activation button */}
      <div className="flex justify-center mb-8">
        <motion.button
          onClick={onActivate}
          className={`relative w-32 h-32 rounded-full border-4 ${
            isActive ? 'border-jarvis-blue' : 'border-gray-600'
          } transition-all duration-300`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className={`absolute inset-2 rounded-full ${
              isActive ? 'bg-jarvis-blue' : 'bg-gray-700'
            }`}
            animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="flex items-center justify-center h-full">
              <span className="text-2xl font-bold">
                {isActive ? 'ACTIVE' : 'OFFLINE'}
              </span>
            </div>
          </motion.div>
        </motion.button>
      </div>

      {/* Messages display */}
      <div className="mb-6 h-64 overflow-y-auto bg-black/30 rounded-lg p-4 space-y-3">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  msg.type === 'user'
                    ? 'bg-blue-600/50'
                    : 'bg-jarvis-blue/20 border border-jarvis-blue/50'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Voice and text input */}
      <div className="space-y-4">
        <div className="flex gap-4">
          <input
            type="text"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            onKeyPress={handleTextInput}
            placeholder="Type or speak your command..."
            className="flex-1 bg-black/40 border border-jarvis-blue/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-jarvis-blue"
            disabled={!isActive}
          />
          <motion.button
            onClick={toggleListening}
            disabled={!isActive}
            className={`px-6 py-3 rounded-lg font-semibold ${
              isListening
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-jarvis-blue hover:bg-jarvis-blue/80'
            } disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isListening ? '🎤 Stop' : '🎤 Speak'}
          </motion.button>
        </div>

        {isListening && transcript && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-jarvis-blue text-sm"
          >
            Listening: {transcript}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
