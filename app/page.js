'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Bot, Trash2 } from 'lucide-react'

export default function Home() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const chatEndRef = useRef(null)

  const HandleChat = async () => {
    if (!message.trim()) return

    setMessages((prev) => [...prev, { role: 'user', content: message }])
    setLoading(true)

    try {
      const _response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      const data = await _response.json()

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.response || '⚠️ Error: No response' },
      ])
    } catch (error) {
      console.error(error)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '⚠️ Failed to fetch response' },
      ])
    } finally {
      setLoading(false)
      setMessage('')
    }
  }

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      HandleChat()
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900 text-white">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between bg-black/40 backdrop-blur-lg sticky top-0 z-10 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-white/10 grid place-items-center">
            <Bot className="h-5 w-5" />
          </div>
          <h1 className="text-lg font-bold tracking-wide">AI Assistant</h1>
        </div>
        <button
          className="rounded-lg p-2 bg-white/10 hover:bg-white/20 transition"
          onClick={() => setMessages([])}
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex justify-start">
            <div className="max-w-[75%] rounded-2xl px-4 py-3 text-sm bg-white/90 text-slate-900 shadow">
              👋 Hi! I’m your AI. Ask me anything ✨
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-end gap-2 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="h-8 w-8 rounded-full bg-indigo-600 grid place-items-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
              )}
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-white/90 text-slate-900 rounded-bl-none'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start gap-2 items-end">
            <div className="h-8 w-8 rounded-full bg-indigo-600 grid place-items-center">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="max-w-[75%] rounded-2xl px-4 py-3 text-sm bg-white/70 text-slate-700 shadow">
              <span className="flex gap-1">
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:200ms]"></span>
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:400ms]"></span>
              </span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </main>

      {/* Input Bar */}
      <footer className="border-t border-white/10 bg-black/40 backdrop-blur-lg p-4">
        <div className="flex gap-2 items-end">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Type your message... (Enter to send)"
            className="flex-1 resize-none rounded-2xl bg-white/90 text-slate-900 placeholder:text-slate-500 px-4 py-3 text-sm leading-6 focus:outline-none shadow"
          />
          <button
            className="shrink-0 rounded-2xl p-3 bg-indigo-600 hover:bg-indigo-500 transition inline-flex items-center justify-center disabled:bg-indigo-600/50"
            onClick={HandleChat}
            disabled={loading}
          >
            {loading ? '...' : <ArrowUp className="h-5 w-5" />}
          </button>
        </div>
      </footer>
    </div>
  )
}
