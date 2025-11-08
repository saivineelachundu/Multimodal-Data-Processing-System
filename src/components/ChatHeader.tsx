import { Trash2 } from 'lucide-react';

interface ChatHeaderProps {
  onClearChat: () => void;
}

export const ChatHeader = ({ onClearChat }: ChatHeaderProps) => {
  return (
    <div className="bg-[#343541] border-b border-gray-700 p-4">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Gemini Chat</h1>
          <p className="text-xs text-gray-400">Powered by Google AI</p>
        </div>

        <button
          onClick={onClearChat}
          className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
          title="Clear chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
