import React, { useState, useRef, useCallback, useEffect } from 'react';
import { SendIcon } from './Icons';

interface PromptInputProps {
  onSend: (prompt: string) => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onSend, isLoading }) => {
  const [prompt, setPrompt] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(() => {
    if (prompt.trim() && !isLoading) {
      onSend(prompt.trim());
      setPrompt('');
    }
  }, [prompt, isLoading, onSend]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [prompt]);
  
  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="relative flex items-center bg-sparks-gray-800 rounded-full shadow-lg">
        <textarea
          ref={textareaRef}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a prompt here"
          rows={1}
          className="w-full bg-transparent p-4 pr-16 text-sparks-gray-100 placeholder-sparks-gray-500 resize-none focus:outline-none overflow-y-hidden"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !prompt.trim()}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors disabled:text-sparks-gray-600 enabled:bg-sparks-red/80 enabled:hover:bg-sparks-red enabled:text-white"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};