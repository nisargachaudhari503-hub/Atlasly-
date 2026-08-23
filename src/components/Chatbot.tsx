/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, Sparkles, User, AlertTriangle } from 'lucide-react';
import { LanguageCode, translations } from '../utils/translation';
import AtlaslyLogo from './AtlaslyLogo';

interface ChatbotProps {
  lang: LanguageCode;
  activeDestination?: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export default function Chatbot({ lang, activeDestination }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const t = translations[lang] || translations.en;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'bot',
          text: t.assistantGreeting,
          timestamp: new Date(),
        },
      ]);
    }
  }, [t, messages.length]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setErrorMsg(null);
    const userText = input.trim();
    setInput('');

    // Append user message
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            sender: m.sender,
            text: m.text,
          })),
          destinationContext: activeDestination,
        }),
      });

      if (!response.ok) {
        throw new Error('API server returned an error');
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'bot',
          text: data.text,
          timestamp: new Date(),
        },
      ]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setErrorMsg('Failed to reach your concierge. Please verify your GEMINI_API_KEY is configured correctly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden">
      
      {/* Floating launcher button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-900 text-white shadow-xl dark:bg-white dark:text-gray-950 focus:outline-none"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </motion.button>

      {/* Expanded Chat Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-18 right-0 flex h-[480px] w-92 flex-col rounded-2xl border border-[#ded6c5] bg-[#fcfbf7]/95 backdrop-blur-md shadow-2xl dark:border-stone-800 dark:bg-stone-950/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900 px-4 py-3.5 rounded-t-2xl text-white dark:border-stone-800">
              <div className="flex items-center gap-2.5">
                <AtlaslyLogo size="sm" showWordmark={false} animated={false} />
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider">{t.assistantTitle}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] text-stone-300 font-bold uppercase">Atlasly AI Concierge</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 max-w-[85%] ${
                      isBot ? 'self-start' : 'self-end flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] ${
                        isBot ? 'bg-[#ede7da] text-stone-700 dark:bg-stone-800 dark:text-stone-300' : 'bg-stone-900 text-white dark:bg-[#ede7da] dark:text-stone-950'
                      }`}
                    >
                      {isBot ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                    </div>
                    <div
                      className={`rounded-xl px-3 py-2 text-xs leading-relaxed ${
                        isBot
                          ? 'bg-[#ede7da] text-stone-800 dark:bg-stone-900 dark:text-stone-200'
                          : 'bg-stone-900 text-white dark:bg-[#ede7da] dark:text-stone-950 font-medium'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Loader */}
              {loading && (
                <div className="flex items-start gap-2 max-w-[80%] self-start">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ede7da] text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                    <Sparkles className="h-3 w-3 animate-spin" />
                  </div>
                  <div className="rounded-xl bg-[#ede7da] px-3 py-2 text-xs text-stone-500 dark:bg-stone-900 flex gap-1">
                    <span className="h-1 w-1 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1 w-1 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1 w-1 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              {/* Error Alert */}
              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 dark:bg-amber-950/20 dark:border-amber-900 text-amber-800 dark:text-amber-400">
                  <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                  <p className="text-[10px] leading-relaxed font-semibold">{errorMsg}</p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="border-t border-[#ede7dc] p-3 flex gap-2 dark:border-stone-800">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chatPlaceholder}
                className="flex-1 rounded-xl border border-[#d6cdba] bg-[#ede7da] px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-stone-900 dark:border-stone-800 dark:bg-stone-900/50 dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-white hover:bg-stone-800 transition-colors disabled:opacity-40 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
