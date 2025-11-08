export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  fileData?: {
    name: string;
    type: string;
    mimeType: string;
  };
  youtubeUrl?: string;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}
