import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const LoadingMessage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex gap-4 p-6 bg-[#444654]"
    >
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-sm flex items-center justify-center bg-[#10a37f]">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="flex-1">
        <div className="flex gap-1 items-center">
          <motion.div
            className="w-2 h-2 bg-gray-400 rounded-full"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            className="w-2 h-2 bg-gray-400 rounded-full"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          />
          <motion.div
            className="w-2 h-2 bg-gray-400 rounded-full"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
          />
        </div>
      </div>
    </motion.div>
  );
};
