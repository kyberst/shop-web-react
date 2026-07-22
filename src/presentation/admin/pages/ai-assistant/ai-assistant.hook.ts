import { useState, useEffect } from 'react';
import { useDependencies } from '@/shared/context/dependencies.context';
import { useTranslation } from 'react-i18next';
import { ChatMessageResponseDto as ChatMessage } from '@/application/dtos/response/ai/chat-message.response.dto';
import { translateChatError } from './logic/error-translator';

export const useAiAssistant = () => {
  const { ai } = useDependencies();
  const { sendChatMessageUseCase, getChatHistoryUseCase } = ai;
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await getChatHistoryUseCase.execute();
        if (history && history.length > 0) {
          const formattedHistory: ChatMessage[] = history.map((m) => ({
            id: m.id || Math.random().toString(),
            role: m.role,
            text: m.content || m.text || '',
            timestamp: m.timestamp ? new Date(m.timestamp) : new Date(),
          }));
          setMessages(formattedHistory);
        } else {
          setMessages([
            {
              id: 'welcome',
              role: 'assistant',
              text: t('admin.ai.welcome', { defaultValue: 'Hello! I am your AI Store Assistant. I can help you category, analyze, and manage products, orders, or categories. Ask me anything!' }),
              timestamp: new Date(),
            }
          ]);
        }
      } catch (error) {
        console.error('Error loading chat history:', error);
        setMessages([
          {
            id: 'welcome',
            role: 'assistant',
            text: t('admin.ai.welcome', { defaultValue: 'Hello! I am your AI Store Assistant. I can help you category, analyze, and manage products, orders, or categories. Ask me anything!' }),
            timestamp: new Date(),
          }
        ]);
      }
    };

    loadHistory();
  }, [getChatHistoryUseCase, t]);

  const quickPrompts = [
    { label: t('admin.ai.prompt1', { defaultValue: 'List products' }), text: 'List all products in the system with their prices and status' },
    { label: t('admin.ai.prompt2', { defaultValue: 'Pending Orders' }), text: 'Show all orders that are currently Pending' },
    { label: t('admin.ai.prompt3', { defaultValue: 'Categories' }), text: 'Get all the active product categories' },
    { label: t('admin.ai.prompt4', { defaultValue: 'Add Coffee' }), text: 'Create a new product named "Premium Coffee", description "Rich and dark roast", price 12.99, categoryId "1", sku "COFFEE-001", image "https://images.unsplash.com/photo-1509042239860-f550ce710b93"' },
  ];

  const sendMessage = async (textToSend?: string) => {
    const promptText = (textToSend || input).trim();
    if (!promptText) return;

    if (!textToSend) {
      setInput('');
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: promptText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const result = await sendChatMessageUseCase.execute(promptText, i18n.language);

      let parsedData: unknown = null;
      if (result.data) {
        try {
          parsedData = JSON.parse(result.data);
        } catch {
          parsedData = result.data;
        }
      }

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: result.message || 'Action executed successfully.',
        timestamp: new Date(),
        action: result.actionPerformed,
        data: parsedData,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const text = translateChatError(error instanceof Error ? error : new Error(String(error)), t);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: t('admin.ai.welcome', { defaultValue: 'Hello! I am your AI Store Assistant. I can help you category, analyze, and manage products, orders, or categories. Ask me anything!' }),
        timestamp: new Date(),
      }
    ]);
  };

  return {
    messages,
    input,
    setInput,
    isLoading,
    sendMessage,
    quickPrompts,
    clearChat,
    t,
  };
};
