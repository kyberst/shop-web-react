import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAiChat } from './ai-chat.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { MarkdownRenderer } from '../markdown-renderer';

export const AiChat: React.FC = () => {
  const { t } = useTranslation();
  const { auth } = useDependencies();
  const { authStore } = auth;
  const { 
    isOpen, 
    toggleChat, 
    messages, 
    input, 
    setInput, 
    handleSendMessage, 
    isLoading,
    chatContainerRef 
  } = useAiChat();

  const user = authStore.useUser();

  if (!user) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Toggle Button */}
      <button
        onClick={toggleChat}
        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 flex items-center justify-center cursor-pointer"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 sm:w-96 h-[480px] max-h-[calc(100vh-120px)] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 z-50">
          <div className="bg-blue-600 p-4 text-white font-bold flex justify-between items-center shrink-0">
            <span>{t('admin.ai.title', { defaultValue: 'AI Assistant' })}</span>
            <span className="text-xs font-normal opacity-80">Powered by LangChain</span>
          </div>

          <div ref={chatContainerRef} className="flex-1 min-h-0 p-4 overflow-y-auto space-y-4">
            {messages.length === 0 && (
              <div className="text-gray-500 text-center mt-10 italic">
                {t('aiChat.welcomeMessage')}
              </div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm break-words ${
                  msg.role === 'user' 
                    ? 'bg-blue-100 text-blue-900 rounded-br-none whitespace-pre-wrap' 
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}>
                  {msg.role === 'user' ? msg.content : <MarkdownRenderer content={msg.content} />}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl text-sm animate-pulse">
                  {t('common.loading', 'Thinking...')}
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-100 flex gap-2 shrink-0 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('aiChat.inputPlaceholder')}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
