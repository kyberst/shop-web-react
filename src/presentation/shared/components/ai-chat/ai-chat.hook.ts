import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const useAiChat = () => {
  const { i18n, t } = useTranslation();
  const { ai } = useDependencies();
  const { sendChatMessageUseCase, getChatHistoryUseCase } = ai;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedHistory, setHasLoadedHistory] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      if (!hasLoadedHistory) {
        loadHistory();
      }
    }
  }, [messages, isOpen]);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const history = await getChatHistoryUseCase.execute();
      if (history && history.length > 0) {
        const formattedHistory: ChatMessage[] = history.map(m => ({
          role: m.role,
          content: m.content || m.text || ''
        }));
        setMessages(formattedHistory);
      }
      setHasLoadedHistory(true);
    } catch (e) {
      console.error('Failed to load chat history:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await sendChatMessageUseCase.execute(userMessage, i18n.language);
      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: t('aiChat.errorProcessing') 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isOpen,
    toggleChat,
    messages,
    input,
    setInput,
    handleSendMessage,
    isLoading,
    chatContainerRef
  };
};
