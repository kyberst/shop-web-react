import { SendChatMessageUseCase } from '@/application/use-cases/ai/send-chat-message.use-case';
import { GetChatHistoryUseCase } from '@/application/use-cases/ai/get-chat-history.use-case';

export interface AiDependencies {
  sendChatMessageUseCase: SendChatMessageUseCase;
  getChatHistoryUseCase: GetChatHistoryUseCase;
}
