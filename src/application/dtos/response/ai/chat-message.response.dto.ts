export interface ChatMessageResponseDto {
  id?: string;
  role: 'user' | 'assistant';
  content?: string;
  text?: string;
  action?: string;
  data?: any;
  timestamp?: Date;
}
