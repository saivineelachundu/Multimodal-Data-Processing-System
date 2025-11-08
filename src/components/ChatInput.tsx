import { useState, useRef, KeyboardEvent } from 'react';
import { Paperclip, Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (text: string, file?: File) => void;
  disabled: boolean;
}

export const ChatInput = ({ onSendMessage, disabled }: ChatInputProps) => {
  const [input, setInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if ((!input.trim() && !selectedFile) || disabled) return;

    onSendMessage(input, selectedFile || undefined);
    setInput('');
    setSelectedFile(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <div className="border-t border-gray-700 bg-[#343541] p-4">
      <div className="max-w-3xl mx-auto">
        {selectedFile && (
          <div className="mb-2 flex items-center gap-2 bg-[#444654] p-2 rounded text-sm text-gray-300">
            <Paperclip className="w-4 h-4" />
            <span>{selectedFile.name}</span>
            <button
              onClick={() => setSelectedFile(null)}
              className="ml-auto text-gray-400 hover:text-white"
            >
              ×
            </button>
          </div>
        )}

        <div className="flex gap-2 items-end bg-[#40414f] rounded-lg border border-gray-600 focus-within:border-gray-500">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="p-3 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileSelect}
            accept=".pdf,.txt,.doc,.docx,image/*,video/*"
          />

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Gemini Chat..."
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent text-white p-3 resize-none outline-none placeholder-gray-400 disabled:cursor-not-allowed max-h-48"
            style={{
              minHeight: '24px',
              maxHeight: '200px',
              overflowY: input.split('\n').length > 5 ? 'auto' : 'hidden',
            }}
          />

          <button
            onClick={handleSubmit}
            disabled={(!input.trim() && !selectedFile) || disabled}
            className="p-3 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs text-center text-gray-500 mt-2">
          Gemini can make mistakes. Check important info.
        </div>
      </div>
    </div>
  );
};
