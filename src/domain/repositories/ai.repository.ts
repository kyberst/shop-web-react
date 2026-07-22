import { ChatEntity } from '@/domain/entities/chat.entity';
import { ChatMessageEntity } from '@/domain/entities/chat-message.entity';

export abstract class AiRepository {
  abstract sendMessage(message: string, language?: string): Promise<ChatEntity>;
  abstract getHistory(): Promise<ChatMessageEntity[]>;
}
