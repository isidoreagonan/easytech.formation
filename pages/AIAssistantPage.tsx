
import React, { useState, useRef, useEffect } from 'react';
import { askAI } from '../services/geminiService';

interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}

const AIAssistantPage: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { sender: 'ai', text: "Bienvenue sur l'Assistant EASYTECH 3.0 ! Je suis prêt à répondre à toutes vos questions sur notre écosystème." }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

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
    
    const suggestions = [
        "Quelle formation choisir pour débuter en design ?",
        "Détails du Pack Ultime complet",
        "Comment accéder à mes cours après paiement ?",
        "Quelle est votre politique de remboursement ?",
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">
                    Assistant IA Ultra-Avancé
                </h1>
                <p className="mt-4 text-lg text-gray-300">
                    Votre intelligence artificielle personnelle, experte de l'écosystème EASYTECH.
                </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-800/50 border border-cyber-blue/30 rounded-lg flex flex-col h-[70vh]">
                     <div className="flex-1 p-6 overflow-y-auto space-y-6">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${msg.sender === 'user' ? 'bg-cyber-blue' : 'bg-electric-purple'}`}>
                                    {msg.sender === 'user' ? '👤' : '🤖'}
                                </div>
                                <div className={`max-w-[80%] p-4 rounded-lg ${msg.sender === 'user' ? 'bg-cyber-blue text-slate-900' : 'bg-slate-700 text-gray-200'}`}>
                                    <p className="whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-electric-purple">🤖</div>
                                <div className="bg-slate-700 p-4 rounded-lg">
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
                     <div className="p-4 border-t border-cyber-blue/30">
                        <form onSubmit={handleSend} className="flex space-x-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Posez votre question sur EASYTECH..."
                                className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue"
                                disabled={isLoading}
                            />
                            <button type="submit" className="bg-cyber-blue text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-cyber-blue/80 transition-colors disabled:opacity-50" disabled={isLoading}>
                                Envoyer
                            </button>
                        </form>
                    </div>
                </div>
                <div className="space-y-6">
                     <div className="bg-slate-800/50 border border-cyber-blue/30 rounded-lg p-6">
                        <h3 className="font-bold text-lg text-cyber-blue mb-4">💡 Questions Fréquentes</h3>
                        <div className="space-y-2">
                             {suggestions.map(q => (
                                <button key={q} onClick={() => handleSend(undefined, q)} className="w-full text-left p-2 bg-slate-700/50 hover:bg-slate-700 text-sm text-gray-300 rounded-md transition-colors">
                                    {q}
                                </button>
                             ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistantPage;
