
import React from 'react';
import { Sender, Message as MessageType } from '../types';
import { UserIcon, SparksIcon, LoadingIcon } from './Icons';
import { CodeBlock } from './CodeBlock';

interface MessageProps {
  message: MessageType;
  isLoading?: boolean;
}

const renderTextWithCodeBlocks = (text: string) => {
    const parts = text.split(/```(\w*)\n([\s\S]*?)```/);
    return parts.map((part, index) => {
        if (index % 3 === 2) { // The code part
            const language = parts[index - 1] || '';
            return <CodeBlock key={index} language={language} code={part.trim()} />;
        } else if (index % 3 === 0) { // The text part
            return part.split('\n').map((line, i) => <p key={`${index}-${i}`}>{line}</p>);
        }
        return null;
    });
};

export const Message: React.FC<MessageProps> = ({ message, isLoading = false }) => {
  const isModel = message.sender === Sender.MODEL;
  
  const containerClasses = `w-full max-w-4xl mx-auto flex items-start space-x-4 py-6 px-4`;

  return (
    <div className={isModel ? 'bg-transparent' : 'bg-sparks-gray-900/50'}>
      <div className={containerClasses}>
        <div className="flex-shrink-0">
          {isModel ? <SparksIcon /> : <UserIcon />}
        </div>
        <div className="flex-grow pt-1 text-sparks-gray-100/90 leading-relaxed">
            {message.text ? renderTextWithCodeBlocks(message.text) : null}
            {isModel && isLoading && !message.text && <LoadingIcon />}
        </div>
      </div>
    </div>
  );
};