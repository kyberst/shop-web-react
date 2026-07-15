import { apiClient } from '@/shared/http/api-client';
import { ChatResponseDto as ChatResponse } from '@/application/dtos/response/ai/chat.response.dto';

export async function sendChatMessage(message: string): Promise<ChatResponse> {
  return await apiClient.post<ChatResponse>('/api/ai/chat', { message });
}
