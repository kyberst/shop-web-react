import { TFunction } from 'i18next';
import { ChatMessageResponseDto as ChatMessage } from '@/application/dtos/response/ai/chat-message.response.dto';

export interface AiAssistantViewProps {
  messages: ChatMessage[];
  input: string;
  setInput: (val: string) => void;
  isLoading: boolean;
  sendMessage: (textToSend?: string) => void;
  quickPrompts: { label: string; text: string }[];
  clearChat: () => void;
  t: TFunction;
}
