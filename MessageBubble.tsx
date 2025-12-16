// components/BeatTheCloser/MessageBubble.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import { Message } from '../../types/game';
import { User, UserRound } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  isLatest?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ 
  message, 
  isLatest = false 
}) => {
  const isCloser = message.role === 'closer';

  return (
    <div
      className={cn(
        "flex gap-2 sm:gap-3 animate-in slide-in-from-bottom-2 duration-300",
        isCloser ? "flex-row" : "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center",
          isCloser 
            ? "bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_12px_rgba(220,38,38,0.3)]" 
            : "bg-gradient-to-br from-blue-600 to-blue-800 shadow-[0_0_12px_rgba(37,99,235,0.3)]"
        )}
      >
        {isCloser ? (
          <UserRound className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        ) : (
          <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={cn(
          "flex-1 max-w-[85%] sm:max-w-[75%]",
          isCloser ? "pr-8 sm:pr-12" : "pl-8 sm:pl-12"
        )}
      >
        {/* Role Label */}
        <div
          className={cn(
            "text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1",
            isCloser ? "text-red-400" : "text-blue-400 text-right"
          )}
        >
          {isCloser ? "The Closer" : "You"}
        </div>

        {/* Bubble */}
        <div
          className={cn(
            "px-3 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-sm sm:text-base leading-relaxed",
            isCloser
              ? "bg-gradient-to-br from-slate-800 to-slate-900 border border-red-900/30 text-slate-100 rounded-tl-sm"
              : "bg-gradient-to-br from-blue-900/50 to-slate-900 border border-blue-800/30 text-slate-100 rounded-tr-sm",
            isLatest && isCloser && "ring-1 ring-red-500/20"
          )}
        >
          {message.text}
        </div>

        {/* Timestamp */}
        <div
          className={cn(
            "text-[10px] text-slate-500 mt-1",
            isCloser ? "text-left" : "text-right"
          )}
        >
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
