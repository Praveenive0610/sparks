
import React, { useState, useRef, useMemo } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { Sender, Message } from './types';
import { ChatHistory } from './components/ChatHistory';
import { PromptInput } from './components/PromptInput';
import { SparksIcon } from './components/Icons';

const API_KEY = process.env.API_KEY;

const WelcomeScreen: React.FC<{ onPromptClick: (prompt: string) => void }> = ({ onPromptClick }) => {
    const examplePrompts = [
        "Brainstorm a list of potential names for a new coffee shop",
        "Explain the theory of relativity in simple terms",
        "Write a short story about a robot who discovers music",
        "Suggest some healthy and easy-to-make dinner recipes",
    ];

    return (
        <div className="flex-1 flex flex-col justify-center items-center p-4">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-medium text-sparks-gray-300">Hello, I'm Sparks</h1>
                <p className="text-2xl text-sparks-gray-500 mt-2">How can I help you today?</p>
            </div>
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4">
                {examplePrompts.map((prompt) => (
                    <button
                        key={prompt}
                        onClick={() => onPromptClick(prompt)}
                        className="bg-sparks-gray-800 p-4 rounded-xl text-left text-sparks-gray-200 hover:bg-sparks-gray-700 transition-colors"
                    >
                        {prompt}
                    </button>
                ))}
            </div>
        </div>
    );
};

const App: React.FC = () => {
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  const ai = useMemo(() => {
    if (!API_KEY) return null;
    return new GoogleGenAI({ apiKey: API_KEY });
  }, []);

  const initializeChat = () => {
      if (!ai) return;
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a helpful and creative assistant.',
        },
      });
  };

  const handleSend = async (prompt: string) => {
    if (!chatRef.current) {
        initializeChat();
    }
    
    if (!chatRef.current) {
        console.error("Chat not initialized");
        setChatHistory(prev => [...prev, {id: crypto.randomUUID(), sender: Sender.MODEL, text: "Error: Could not initialize AI chat. Please check your API key."}])
        return;
    }

    setIsLoading(true);
    
    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: Sender.USER,
      text: prompt,
    };
    
    const modelMessageId = crypto.randomUUID();
    const modelMessage: Message = {
        id: modelMessageId,
        sender: Sender.MODEL,
        text: "",
    }
    
    setChatHistory(prev => [...prev, userMessage, modelMessage]);

    try {
        const result = await chatRef.current.sendMessageStream({ message: prompt });
        let streamedText = "";

        for await (const chunk of result) {
            streamedText += chunk.text;
            setChatHistory(prev => 
                prev.map(msg => 
                    msg.id === modelMessageId ? { ...msg, text: streamedText } : msg
                )
            );
        }
    } catch (error) {
        console.error("Error sending message:", error);
        setChatHistory(prev => 
            prev.map(msg => 
                msg.id === modelMessageId ? { ...msg, text: "Sorry, something went wrong. Please try again." } : msg
            )
        );
    } finally {
        setIsLoading(false);
    }
  };
  
  if (!API_KEY) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-sparks-bg text-white p-4">
          <SparksIcon className="w-16 h-16 mb-4"/>
          <h1 className="text-2xl mb-2">Welcome to Sparks</h1>
          <p className="text-sparks-gray-400 text-center">API Key not found. Please set the `process.env.API_KEY` environment variable.</p>
      </div>
    )
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-sparks-bg">
      <header className="p-4 text-xl font-medium text-sparks-gray-200">Sparks</header>
      <div className="flex-1 flex flex-col overflow-hidden">
        {chatHistory.length === 0 ? (
          <WelcomeScreen onPromptClick={handleSend} />
        ) : (
          <ChatHistory messages={chatHistory} isLoading={isLoading} />
        )}
      </div>
      <footer className="w-full">
        <PromptInput onSend={handleSend} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;