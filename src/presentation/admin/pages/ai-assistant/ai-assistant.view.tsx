import React, { useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, User, Trash2, CheckCircle2, ChevronRight } from 'lucide-react';
import { DataPreview } from './components/data-preview.component';
import { AiAssistantViewProps } from './ai-assistant-view.types';
import { MarkdownRenderer } from '@/presentation/shared/components/markdown-renderer';

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  messages,
  input,
  setInput,
  isLoading,
  sendMessage,
  quickPrompts,
  clearChat,
  t,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden font-sans">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-150 flex justify-between items-center bg-gray-50/50">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#FF6A00] flex items-center justify-center">
            <Sparkles size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900">{t('admin.ai.title', { defaultValue: 'AI Operations Assistant' })}</h1>
            <p className="text-xs text-gray-400 font-medium">Powered by Gemini - JSON Structured Operations</p>
          </div>
        </div>
        <button onClick={clearChat} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Clear Chat">
          <Trash2 size={16} />
        </button>
      </div>

      {/* Message Area */}
      <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4 bg-[#FAFAFC]">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role !== 'user' && (
              <div className="w-8 h-8 rounded-full bg-orange-50 text-[#FF6A00] flex items-center justify-center border border-orange-100 shrink-0">
                <Bot size={16} />
              </div>
            )}
            
            <div className={`max-w-[75%] rounded-2xl p-4 shadow-xs ${msg.role === 'user' ? 'bg-[#FF6A00] text-white' : 'bg-white border border-gray-150 text-gray-800'}`}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${msg.role === 'user' ? 'text-orange-100' : 'text-gray-400'}`}>
                  {msg.role === 'user' ? t('admin.ai.you', { defaultValue: 'You' }) : t('admin.ai.assistant', { defaultValue: 'Assistant' })}
                </span>
                {msg.action && msg.action !== 'none' && (
                  <span className="inline-flex items-center gap-0.5 bg-green-50 text-green-700 text-[9px] font-bold px-1.5 py-0.2 rounded-md border border-green-100 uppercase">
                    <CheckCircle2 size={10} />
                    {msg.action}
                  </span>
                )}
              </div>
              {msg.role === 'user' ? (
                <p className="text-sm font-medium leading-relaxed whitespace-pre-line">{msg.text}</p>
              ) : (
                <MarkdownRenderer content={msg.text} />
              )}
              {msg.role !== 'user' && msg.data && <DataPreview data={msg.data} action={msg.action} />}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 border border-gray-200">
                <User size={16} />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4 justify-start">
            <div className="w-8 h-8 rounded-full bg-orange-50 text-[#FF6A00] flex items-center justify-center border border-orange-100 animate-pulse">
              <Bot size={16} />
            </div>
            <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Quick Chips */}
      {messages.length === 1 && (
        <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">{t('admin.ai.quickSuggestions', { defaultValue: 'Try these actions' })}</p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((p, i) => (
              <button
                key={i} onClick={() => sendMessage(p.text)} disabled={isLoading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-orange-50 hover:text-[#FF6A00] hover:border-orange-200 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 transition-all shadow-2xs cursor-pointer disabled:opacity-50"
              >
                {p.label}
                <ChevronRight size={12} className="opacity-40" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t border-gray-150 bg-white flex gap-3">
        <input
          type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyPress} disabled={isLoading}
          placeholder={t('admin.ai.placeholder', { defaultValue: 'Ask the assistant to query or update store data...' })}
          className="flex-1 bg-gray-55 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-all disabled:opacity-60"
        />
        <button
          onClick={() => sendMessage()} disabled={isLoading || !input.trim()}
          className="bg-[#FF6A00] hover:bg-[#E65F00] text-white p-3.5 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center cursor-pointer"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
