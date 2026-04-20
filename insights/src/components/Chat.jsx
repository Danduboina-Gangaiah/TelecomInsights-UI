import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
// Hello Subham
export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: '👋 Hey there! I\'m your Telecom Insights AI assistant. Ask me anything about your data analytics and I\'ll help you get the insights you need!',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e) => {
    e.preventDefault()

    if (!inputValue.trim()) return

    // Add user message to chat
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setLoading(true)
    setError('')

    try {
      // Call backend /chat endpoint using Axios
      const { data } = await axios.post(
        'http://localhost:8080/chat',
        {
          message: inputValue,
          userId: localStorage.getItem('userEmail'),
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('authToken')}`,
          },
        }
      )

      // Add bot response to chat
      const botMessage = {
        id: messages.length + 2,
        text: data.response || data.message || 'I understand. How else can I help?',
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (err) {
      setError('Failed to send message. Please check your connection and try again.')
      console.error('Chat error:', err)

      // Add error message to chat
      const errorMessage = {
        id: messages.length + 2,
        text: '❌ Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-xl shadow-gray-200 overflow-hidden border border-gray-200">
      {/* Chat messages area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-gradient-to-b from-gray-50 to-white">
        {messages.map((message, idx) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <div
              className={`max-w-sm px-5 py-3 rounded-2xl transition-all duration-200 hover:scale-105 ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-br-none shadow-lg shadow-indigo-200'
                  : 'bg-gray-100 text-gray-900 rounded-bl-none border border-gray-200 shadow-md'
              }`}
            >
              <p className="text-sm leading-relaxed font-medium">{message.text}</p>
              <span
                className={`text-xs mt-2 block font-medium opacity-70 ${
                  message.sender === 'user' ? 'text-indigo-100' : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 px-5 py-3 rounded-2xl rounded-bl-none border border-gray-200 shadow-md">
              <div className="flex space-x-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Error message */}
      {error && (
        <div className="px-8 py-3 bg-red-50 border-t border-red-200 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Input area */}
      <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-6 bg-white">
        <div className="flex space-x-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-200 font-medium"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !inputValue.trim()}
            className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl shadow-indigo-200 transform hover:scale-105 active:scale-95"
          >
            {loading ? (
              <span className="flex items-center">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              </span>
            ) : (
              'Send'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
