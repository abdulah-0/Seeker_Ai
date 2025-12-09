import React, { useState, useEffect, useRef } from 'react';
import { Shield, Sparkles, Loader2 } from 'lucide-react';
import { InputArea } from './InputArea';
import { MessageItem } from './MessageItem';
import { useChat, type AnalysisResult } from '../hooks/useChat';

interface DisplayMessage {
    id: string;
    role: 'user' | 'assistant';
    content?: string;
    result?: AnalysisResult;
}

export const ChatInterface: React.FC = () => {
    const { analyzeNews, loading, result, step, error } = useChat();
    const [messages, setMessages] = useState<DisplayMessage[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading, step]);

    useEffect(() => {
        if (!loading && result) {
            const lastMsg = messages[messages.length - 1];
            if (lastMsg?.result !== result) {
                const newMessage: DisplayMessage = {
                    id: Date.now().toString(),
                    role: 'assistant',
                    result: result
                };
                setMessages(prev => [...prev, newMessage]);
            }
        }
    }, [loading, result]);

    useEffect(() => {
        if (error) {
            setMessages(prev => [...prev, {
                id: Date.now().toString(),
                role: 'assistant',
                content: `⚠️ ${error}`
            }]);
        }
    }, [error]);

    const handleSend = async (text: string) => {
        const userMsg: DisplayMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: text
        };
        setMessages(prev => [...prev, userMsg]);
        await analyzeNews(text);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minHeight: '100vh',
            width: '100%',
            padding: '0 1rem'
        }}>
            {/* Header - Centered */}
            <header style={{
                width: '100%',
                maxWidth: '1024px',
                paddingTop: '1.5rem',
                paddingBottom: '1rem',
                display: 'flex',
                justifyContent: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                        className="hover-lift"
                        style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '1rem',
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'var(--shadow-glow)'
                        }}
                    >
                        <Shield className="text-white" size={22} strokeWidth={2.5} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h1 style={{
                            fontSize: '1.5rem',
                            fontWeight: 800,
                            color: 'white',
                            margin: 0,
                            letterSpacing: '-0.025em'
                        }}>
                            Seeker AI
                        </h1>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            marginTop: '0.25rem'
                        }}>
                            <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                backgroundColor: '#34d399',
                                boxShadow: '0 0 10px rgba(52, 211, 153, 0.8)'
                            }} className="animate-pulse" />
                            <span style={{
                                fontSize: '0.75rem',
                                color: '#9ca3af',
                                fontWeight: 500
                            }}>
                                AI Online
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Messages Area - Centered */}
            <div style={{
                flex: 1,
                width: '100%',
                maxWidth: '1024px',
                overflowY: 'auto',
                padding: '1.5rem 0'
            }}>
                {messages.length === 0 ? (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '60vh',
                        textAlign: 'center'
                    }}>
                        <div
                            className="hover-lift animate-fade-in"
                            style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '1.5rem',
                                background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                boxShadow: 'var(--shadow-glow)'
                            }}
                        >
                            <Sparkles className="text-white" size={36} strokeWidth={2} />
                        </div>
                        <h2 className="animate-fade-in" style={{
                            fontSize: '2rem',
                            fontWeight: 800,
                            color: 'white',
                            marginBottom: '0.75rem'
                        }}>
                            Verify Any News
                        </h2>
                        <p className="animate-fade-in" style={{
                            fontSize: '1.125rem',
                            color: '#9ca3af',
                            maxWidth: '28rem',
                            margin: '0 auto'
                        }}>
                            Paste any article, headline, or claim to analyze its authenticity
                        </p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {messages.map((msg) => (
                            <MessageItem
                                key={msg.id}
                                role={msg.role}
                                content={msg.content}
                                result={msg.result}
                            />
                        ))}

                        {loading && (
                            <div style={{ display: 'flex', justifyContent: 'center' }} className="animate-fade-in">
                                <div className="glass-panel hover-lift" style={{
                                    borderRadius: '1.5rem',
                                    padding: '1rem 1.5rem',
                                    border: '1px solid rgba(99, 102, 241, 0.3)'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <Loader2 className="animate-spin" style={{ color: '#818cf8' }} size={20} />
                                        <span style={{
                                            fontSize: '0.875rem',
                                            fontWeight: 500,
                                            color: '#c7d2fe'
                                        }}>
                                            {step || 'Analyzing...'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input - Centered and Sticky */}
            <div style={{
                position: 'sticky',
                bottom: 0,
                width: '100%',
                maxWidth: '1024px',
                paddingBottom: '2rem',
                paddingTop: '1.5rem',
                background: 'linear-gradient(to top, var(--color-bg-deep) 70%, transparent)'
            }}>
                <InputArea onSend={handleSend} disabled={loading} />
            </div>
        </div>
    );
};
