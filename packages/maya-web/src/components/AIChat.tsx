import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles } from 'lucide-react'
import { generateMayaInterpretation } from '@/lib/ai-client'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  kinData?: any
}

interface AIChatProps {
  kinData?: any
  initialPrompt?: string
}

export function AIChat({ kinData, initialPrompt }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize with welcome message
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        role: 'assistant',
        content: kinData 
          ? `Hello! I can see you have Maya calendar data for ${kinData.tone} ${kinData.nahual}. I'm here to help you understand the deeper meanings and guidance from your Maya calendar position. Feel free to ask me about your Kin, life purpose, daily guidance, or any questions about Maya wisdom.`
          : 'Welcome! I\'m your Maya calendar AI guide. I can help you understand Maya calendar calculations, interpret Kin meanings, and provide guidance based on ancient Maya wisdom. How can I assist you today?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }
  }, [kinData])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (initialPrompt && !loading) {
      handleSendMessage(initialPrompt)
    }
  }, [initialPrompt])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || input.trim()
    if (!content || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      // Generate AI response
      const response = await generateMayaInterpretation(content, kinData)
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        kinData
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again or rephrase your question.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickPrompts = [
    'What does my Kin mean?',
    'How can I use this wisdom in daily life?',
    'What are my strengths and challenges?',
    'Tell me about Maya calendar wisdom'
  ]

  return (
    <div id="ai-chat-container" className="maya-container">
      <div id="ai-chat-card" className="maya-card h-96 flex flex-col">
        {/* Header */}
        <div id="ai-chat-header" className="flex items-center gap-3 p-4 border-b border-gray-200">
          <div id="ai-chat-avatar" className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-600" />
          </div>
          <div id="ai-chat-title">
            <h3 className="font-semibold text-gray-900">Maya AI Guide</h3>
            <p className="text-sm text-gray-600">Ask me about Maya calendar wisdom</p>
          </div>
        </div>

        {/* Messages */}
        <div id="ai-chat-messages" className="flex-1 overflow-y-auto p-4 space-y-4" role="log" aria-live="polite" aria-label="Chat messages">
          {messages.map((message) => (
            <div
              key={message.id}
              id={`ai-chat-message-${message.id}`}
              className={`flex items-start gap-3 ${
                message.role === 'user' ? 'flex-row-reverse' : ''
              }`}
              role="article"
              aria-label={`${message.role} message`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>

              <div className={`flex-1 max-w-xs sm:max-w-md ${
                message.role === 'user' ? 'text-right' : ''
              }`}>
                <div className={`inline-block p-3 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          
          {loading && (
            <div id="ai-chat-loading" className="flex items-start gap-3" role="status" aria-label="AI is typing">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-gray-600" />
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" aria-hidden="true"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} aria-hidden="true"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} aria-hidden="true"></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        {messages.length <= 2 && (
          <div id="ai-chat-quick-prompts" className="px-4 py-2 border-t border-gray-200">
            <p id="ai-chat-quick-prompts-label" className="text-xs text-gray-600 mb-2">Quick questions:</p>
            <div id="ai-chat-quick-prompts-list" className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  id={`ai-chat-quick-prompt-${prompt.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => handleSendMessage(prompt)}
                  className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
                  disabled={loading}
                  aria-label={`Send prompt: ${prompt}`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div id="ai-chat-input-container" className="p-4 border-t border-gray-200">
          <div id="ai-chat-input-form" className="flex gap-2">
            <textarea
              id="ai-chat-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about Maya calendar wisdom..."
              className="flex-1 resize-none rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
              rows={1}
              disabled={loading}
              aria-label="Type your message here"
              aria-describedby="ai-chat-input-help"
            />
            <button
              id="ai-chat-send-button"
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div id="ai-chat-input-help" className="sr-only">
            Press Enter to send your message, Shift+Enter for new line
          </div>
        </div>
      </div>
    </div>
  )
}