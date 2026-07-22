import { AiRepository } from '@/domain/repositories/ai.repository';
import { ChatMessageResponseDto } from '@/application/dtos/response/ai/chat-message.response.dto';

export class GetChatHistoryUseCase {
  constructor(private aiRepository: AiRepository) {}

  async execute(): Promise<ChatMessageResponseDto[]> {
    const history = await this.aiRepository.getHistory();
    return history.map(entity => ({
      id: entity.id,
      role: entity.role,
      content: entity.content,
      text: entity.text,
      action: entity.action,
      data: entity.data,
      timestamp: entity.timestamp,
    }));
  }
}
