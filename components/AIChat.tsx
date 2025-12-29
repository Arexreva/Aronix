
import React, { useState, useRef, useEffect } from 'react';
import { GeminiAssistant } from '../services/geminiService';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'Hi! I’m the Hen Mother helper. Ask me about our menu, hours, or policies!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<GeminiAssistant | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current = new GeminiAssistant();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    if (chatRef.current) {
      const response = await chatRef.current.askQuestion(userMsg);
      setMessages(prev => [...prev, { role: 'bot', text: response || 'I missed that, could you try again?' }]);
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#E6E0D9]">
          <div className="bg-[#B34D2E] text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🐔</span>
              <span className="font-bold serif-font">Ask Hen Mother</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-75">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FCFAF7]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' ? 'bg-[#B34D2E] text-white rounded-br-none' : 'bg-white border border-[#E6E0D9] text-[#332D29] rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E6E0D9] p-3 rounded-2xl rounded-bl-none">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 border-t bg-white">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about cinnamon buns..."
                className="w-full pl-4 pr-12 py-2.5 rounded-full border border-[#E6E0D9] focus:outline-none focus:ring-2 focus:ring-[#B34D2E]/20 focus:border-[#B34D2E] text-sm"
              />
              <button
                type="submit"
                className="absolute right-2 top-1.5 text-[#B34D2E] hover:scale-110 transition-transform disabled:opacity-50"
                disabled={isLoading}
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#B34D2E] text-white p-4 rounded-full shadow-lg hover:scale-105 transition-all flex items-center space-x-2 group"
        >
          <span className="font-bold serif-font hidden group-hover:inline-block pl-2">Need help?</span>
          <span className="text-2xl">🐔</span>
        </button>
      )}
    </div>
  );
};

export default AIChat;
