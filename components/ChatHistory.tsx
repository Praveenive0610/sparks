
import React, { useRef, useEffect } from 'react';
import { Message as MessageType } from '../types';
import { Message } from './Message';

interface ChatHistoryProps {
  messages: MessageType[];
  isLoading: boolean;
}

export const ChatHistory: React.FC<ChatHistoryProps> = ({ messages, isLoading }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto">
      {messages.map((msg, index) => (
        <Message key={msg.id} message={msg} isLoading={isLoading && index === messages.length - 1} />
      ))}
      <div ref={endOfMessagesRef} />
    </div>
  );
};
