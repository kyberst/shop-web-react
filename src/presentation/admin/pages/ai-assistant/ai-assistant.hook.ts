import { useState } from 'react';
import { useDependencies } from '@/shared/context/dependencies.context';
import { useTranslation } from 'react-i18next';
import { ChatMessageResponseDto as ChatMessage } from '@/application/dtos/response/ai/chat-message.response.dto';
import { AppError } from '@/shared/errors/app-error';

export const useAiAssistant = () => {
  const { sendChatMessage } = useDependencies();
  const { t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: t('admin.ai.welcome', { defaultValue: 'Hello! I am your AI Store Assistant. I can help you category, analyze, and manage products, orders, or categories. Ask me anything, like: "Show me all products with less than 10 stock" or "Update the status of order #123 to Shipped".' }),
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
      const result = await sendChatMessage(promptText);

      let parsedData: any = null;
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
    } catch (error: any) {
      let text = '';
      if (error instanceof AppError || (error && typeof error === 'object' && error.name === 'AppError')) {
        const errorCode = error.resultType || error.code;
        const keys = [
          `api.messages.${errorCode}`,
          `admin.ai.errors.${errorCode}`
        ];
        
        let translated = errorCode;
        for (const key of keys) {
          const tValue = t(key);
          if (tValue !== key) {
            translated = tValue;
            break;
          }
        }
        
        if (translated !== errorCode) {
          text = translated;
        } else {
          text = t('api.messages.UNKNOWN_ERROR', { defaultValue: 'An unexpected error occurred. Please try again later.' });
        }
      } else {
        text = t('api.messages.UNKNOWN_ERROR', { defaultValue: 'An unexpected error occurred. Please try again later.' });
      }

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
