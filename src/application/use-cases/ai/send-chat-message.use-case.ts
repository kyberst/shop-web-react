import { AiRepository } from '@/domain/repositories/ai.repository';
import { ChatResponseDto } from '@/application/dtos/response/ai/chat.response.dto';

export class SendChatMessageUseCase {
  constructor(private aiRepository: AiRepository) {}

  async execute(message: string, language?: string): Promise<ChatResponseDto> {
    const chatEntity = await this.aiRepository.sendMessage(message, language);
    return {
      message: chatEntity.message,
      actionPerformed: chatEntity.actionPerformed,
      data: chatEntity.data,
    };
  }
}
