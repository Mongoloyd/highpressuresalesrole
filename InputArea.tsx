// components/BeatTheCloser/InputArea.tsx

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InputAreaProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export const InputArea: React.FC<InputAreaProps> = ({
  onSend,
  disabled = false,
  placeholder = "Stand your ground...",
  className
}) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, [input]);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (trimmed && !disabled) {
      onSend(trimmed);
      setInput('');
      // Reset height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={cn(
      "border-t border-slate-800 bg-slate-900/80 backdrop-blur-sm p-3 sm:p-4",
      className
    )}>
      <div className="flex gap-2 sm:gap-3 items-end">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            rows={1}
            className={cn(
              "w-full px-4 py-3 rounded-2xl resize-none",
              "bg-slate-800 border border-slate-700",
              "text-slate-100 placeholder:text-slate-500",
              "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "text-sm sm:text-base",
              "transition-all duration-200"
            )}
            style={{ minHeight: '48px', maxHeight: '120px' }}
          />
        </div>

        <Button
          onClick={handleSubmit}
          disabled={disabled || !input.trim()}
          size="icon"
          className={cn(
            "h-12 w-12 rounded-xl flex-shrink-0",
            "bg-gradient-to-br from-blue-600 to-blue-700",
            "hover:from-blue-500 hover:to-blue-600",
            "disabled:from-slate-700 disabled:to-slate-800 disabled:text-slate-500",
            "shadow-lg shadow-blue-900/30",
            "transition-all duration-200"
          )}
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>

      {/* Character hint */}
      <div className="flex justify-between items-center mt-2 px-1">
        <span className="text-[10px] text-slate-500">
          Press Enter to send, Shift+Enter for new line
        </span>
        {input.length > 200 && (
          <span className={cn(
            "text-[10px]",
            input.length > 300 ? "text-amber-400" : "text-slate-500"
          )}>
            {input.length} chars
          </span>
        )}
      </div>
    </div>
  );
};

export default InputArea;
