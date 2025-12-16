// components/BeatTheCloser/ChatArea.tsx

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Message } from '../../types/game';
import { MessageBubble } from './MessageBubble';
import { Loader2 } from 'lucide-react';

interface ChatAreaProps {
  messages: Message[];
  isLoading?: boolean;
  className?: string;
}

export const ChatArea: React.FC<ChatAreaProps> = ({ 
  messages, 
  isLoading = false,
  className 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div
      ref={scrollRef}
      className={cn(
        "flex-1 overflow-y-auto px-3 sm:px-4 py-4",
        "scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent",
        className
      )}
    >
      <div className="flex flex-col gap-4 sm:gap-5">
        {messages.map((message, index) => (
          <MessageBubble
            key={message.id}
            message={message}
            isLatest={index === messages.length - 1}
          />
        ))}

        {/* Typing Indicator */}
        {isLoading && (
          <div className="flex gap-2 sm:gap-3 animate-in fade-in duration-300">
            <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
              <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-spin" />
            </div>
            <div className="flex-1 max-w-[75%]">
              <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 text-red-400">
                The Closer
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-gradient-to-br from-slate-800 to-slate-900 border border-red-900/30">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-red-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 bg-red-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 bg-red-400 rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default ChatArea;
