import { AiDependencies } from '@/shared/interfaces/dependencies/ai-dependencies.interface';
import { ApiAiRepository } from '@/infrastructure/repositories/api-ai.repository';
import { apiClient } from '@/shared/http/api-client';
import { SendChatMessageUseCase } from '@/application/use-cases/ai/send-chat-message.use-case';
import { GetChatHistoryUseCase } from '@/application/use-cases/ai/get-chat-history.use-case';

let aiRepoInstance: ApiAiRepository | null = null;

const getAiRepo = () => {
  if (!aiRepoInstance) aiRepoInstance = new ApiAiRepository(apiClient);
  return aiRepoInstance;
};

let sendChatMessageUseCaseInstance: SendChatMessageUseCase | null = null;
let getChatHistoryUseCaseInstance: GetChatHistoryUseCase | null = null;

export const aiDependencies: AiDependencies = {
  get sendChatMessageUseCase() {
    if (!sendChatMessageUseCaseInstance) sendChatMessageUseCaseInstance = new SendChatMessageUseCase(getAiRepo());
    return sendChatMessageUseCaseInstance;
  },
  get getChatHistoryUseCase() {
    if (!getChatHistoryUseCaseInstance) getChatHistoryUseCaseInstance = new GetChatHistoryUseCase(getAiRepo());
    return getChatHistoryUseCaseInstance;
  },
};
