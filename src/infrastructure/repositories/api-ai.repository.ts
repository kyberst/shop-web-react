import { AiRepository } from '@/domain/repositories/ai.repository';
import { ChatEntity } from '@/domain/entities/chat.entity';
import { ChatMessageEntity } from '@/domain/entities/chat-message.entity';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';

export class ApiAiRepository implements AiRepository {
  constructor(private httpClient: IHttpClient) {}

  async sendMessage(message: string, language?: string): Promise<ChatEntity> {
    const response = await this.httpClient.post<any>('/api/ai/chat', { message, language });
    return {
      message: response.message,
      actionPerformed: response.actionPerformed,
      data: response.data,
    };
  }

  async getHistory(): Promise<ChatMessageEntity[]> {
    const response = await this.httpClient.post<any[]>('/api/ai/chat/history', {});
    return response.map(item => ({
      id: item.id,
      role: item.role,
      content: item.content,
      text: item.text,
      action: item.action,
      data: item.data,
      timestamp: item.timestamp ? new Date(item.timestamp) : undefined,
    })) || [];
  }
}
