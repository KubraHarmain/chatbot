import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { ChatMessage, Park } from '../types';
import { getChatbotResponse } from '../services/geminiService';
import { useLanguage } from '../LanguageContext';
import { useTranslations } from '../useTranslations';

interface ChatbotProps {
    isOpen: boolean;
    onClose: () => void;
    parkContext: Park;
}

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
);

export const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose, parkContext }) => {
    const { language } = useLanguage();
    const t = useTranslations();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    const storageKey = `chatHistory_${parkContext.id}_${language}`;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        if (isOpen) {
            try {
                const savedHistory = localStorage.getItem(storageKey);
                if (savedHistory && JSON.parse(savedHistory).length > 0) {
                    setMessages(JSON.parse(savedHistory));
                } else {
                    const parkName = t[`${parkContext.id}Name` as keyof typeof t] as string;
                    const greeting = t.chatbotGreeting.replace('{parkName}', parkName);
                    setMessages([{ sender: 'bot', text: greeting }]);
                }
            } catch (error) {
                console.error("Error loading chat history from localStorage:", error);
                const parkName = t[`${parkContext.id}Name` as keyof typeof t] as string;
                const greeting = t.chatbotGreeting.replace('{parkName}', parkName);
                setMessages([{ sender: 'bot', text: greeting }]);
            }
        }
    }, [isOpen, parkContext.id, language, t]); // Added language and t to dependency array

    useEffect(() => {
        if (isOpen && messages.length > 0) {
            try {
                localStorage.setItem(storageKey, JSON.stringify(messages));
            } catch (error) {
                console.error("Error saving chat history to localStorage:", error);
            }
        }
    }, [messages, isOpen, storageKey]);

    const sendQuery = useCallback(async (query: string) => {
        if (!query.trim() || isLoading) return;

        const userMessage: ChatMessage = { sender: 'user', text: query };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // Language parameter is no longer needed as the service is now fully bilingual
            const botResponseText = await getChatbotResponse(query, parkContext);
            const botMessage: ChatMessage = { sender: 'bot', text: botResponseText };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Chatbot error:', error);
            const errorMessage: ChatMessage = { sender: 'bot', text: "I'm having some trouble right now. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [isLoading, parkContext]);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendQuery(input);
        setInput('');
    };

    const handlePromptClick = (promptText: string) => {
        sendQuery(promptText);
    };

    return (
        <div className={`fixed bottom-0 right-0 m-4 md:m-6 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'} z-50`}>
            <div className="w-[calc(100vw-2rem)] max-w-sm h-[70vh] max-h-[40rem] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                <header className="bg-gradient-to-r from-yellow-500 to-red-500 text-white p-4 flex justify-between items-center shadow-md">
                    <h3 className="font-bold text-lg">{t.chatbotTitle}</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-white/20 transition-colors">
                        <CloseIcon />
                    </button>
                </header>

                <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm md:text-base ${msg.sender === 'user' ? 'bg-red-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                             <div className="max-w-[80%] p-3 rounded-2xl bg-gray-200 text-gray-800 rounded-bl-none flex items-center space-x-2">
                                <span className="block w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="block w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="block w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    {messages.length === 1 && (
                        <div className="pt-2 space-y-2 animate-fade-in">
                            <p className="text-sm text-gray-500 px-2">{t.chatbotPromptSuggestion}</p>
                            <div className="flex flex-wrap gap-2">
                                {(t.chatbotPrompts as string[]).map((prompt, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handlePromptClick(prompt)}
                                        className="bg-white border border-gray-300 text-red-600 px-3 py-1 rounded-full hover:bg-gray-100 transition-colors text-sm"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleFormSubmit} className="p-3 border-t bg-white flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={t.chatbotPlaceholder}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400"
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading || !input.trim()} className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 disabled:bg-gray-400 transition-colors duration-300">
                        <SendIcon />
                    </button>
                </form>
            </div>
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};