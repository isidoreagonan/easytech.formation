
import React, { useState, useRef, useEffect, useContext } from 'react';
import { askAI } from '../services/geminiService';
import { AuthContext } from '../App';

interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}

const AIWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        { sender: 'ai', text: "Bonjour ! Je suis votre assistant IA EASYTECH 3.0. Comment puis-je vous aider ?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { currentUser } = useContext(AuthContext);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e?: React.FormEvent, question?: string) => {
        if (e) e.preventDefault();
        const userMessage = question || input;
        if (!userMessage.trim()) return;

        setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
        setInput('');
        setIsLoading(true);

        try {
            const aiResponse = await askAI(userMessage);
            setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        } catch (error) {
            setMessages(prev => [...prev, { sender: 'ai', text: "Désolé, une erreur est survenue." }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const quickSuggestions = ["Formations", "Prix Pack", "S'inscrire"];

    return (
        <div className="fixed bottom-5 right-5 z-[10000]">
            <div className={`transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                 <div className="w-80 h-[500px] bg-slate-800/90 backdrop-blur-lg border border-cyber-blue/50 rounded-lg shadow-2xl shadow-cyber-blue/50 flex flex-col mb-4">
                    <div className="p-3 bg-gradient-to-r from-cyber-blue to-electric-purple text-white font-bold rounded-t-lg flex justify-between items-center">
                        Assistant EASYTECH 3.0
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200 text-2xl">&times;</button>
                    </div>
                    <div className="flex-1 p-3 overflow-y-auto space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-cyber-blue text-slate-900' : 'bg-slate-700 text-gray-200'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-700 p-3 rounded-lg">
                                    <div className="flex items-center space-x-1">
                                        <span className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse"></span>
                                        <span className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse delay-75"></span>
                                        <span className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse delay-150"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="p-3 border-t border-cyber-blue/30">
                         <div className="flex space-x-2 mb-2">
                             {quickSuggestions.map(q => (
                                <button key={q} onClick={() => handleSend(undefined, q)} className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-xs text-cyber-blue rounded-full transition-colors">{q}</button>
                             ))}
                        </div>
                        <form onSubmit={handleSend} className="flex space-x-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Votre question..."
                                className="flex-1 bg-slate-900 border border-slate-600 rounded-md p-2 text-sm text-white focus:ring-cyber-blue focus:border-cyber-blue"
                                disabled={isLoading}
                            />
                            <button type="submit" className="bg-cyber-blue text-slate-900 px-4 py-2 rounded-md hover:bg-cyber-blue/80 transition-colors disabled:opacity-50" disabled={isLoading}>
                                🚀
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="bg-gradient-to-r from-cyber-blue to-electric-purple text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-3xl transform hover:scale-110 transition-transform animate-pulse">
                🤖
            </button>
        </div>
    );
};

export default AIWidget;
