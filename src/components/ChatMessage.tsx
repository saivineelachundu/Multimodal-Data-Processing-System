import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message } from '../types/chat';
import { User, Sparkles, FileText, Video } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-4 p-6 ${
        isUser ? 'bg-transparent' : 'bg-[#444654]'
      }`}
    >
      <div className="flex-shrink-0">
        <div
          className={`w-8 h-8 rounded-sm flex items-center justify-center ${
            isUser ? 'bg-[#5436da]' : 'bg-[#10a37f]'
          }`}
        >
          {isUser ? (
            <User className="w-5 h-5 text-white" />
          ) : (
            <Sparkles className="w-5 h-5 text-white" />
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="text-white">
          {message.fileData && (
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-300">
              {message.fileData.type.startsWith('video') ? (
                <Video className="w-4 h-4" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
              <span>{message.fileData.name}</span>
            </div>
          )}

          {message.youtubeUrl && (
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-300">
              <Video className="w-4 h-4" />
              <span>YouTube: {message.youtubeUrl}</span>
            </div>
          )}

          {isUser ? (
            <div className="whitespace-pre-wrap">{message.content}</div>
          ) : (
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code: ({ className, children, ...props }) => {
                    const isInline = !className;
                    return isInline ? (
                      <code
                        className="bg-gray-700 px-1.5 py-0.5 rounded text-sm"
                        {...props}
                      >
                        {children}
                      </code>
                    ) : (
                      <code
                        className={`${className} block bg-black p-4 rounded-lg overflow-x-auto`}
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                  pre: ({ children }) => <pre className="my-2">{children}</pre>,
                  ul: ({ children }) => <ul className="list-disc ml-4 my-2">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal ml-4 my-2">{children}</ol>,
                  li: ({ children }) => <li className="my-1">{children}</li>,
                  p: ({ children }) => <p className="my-2">{children}</p>,
                  h1: ({ children }) => <h1 className="text-2xl font-bold my-3">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-xl font-bold my-2">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-lg font-bold my-2">{children}</h3>,
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
