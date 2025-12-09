import React from 'react';
import { User, Bot, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import type { AnalysisResult } from '../hooks/useChat';

interface MessageItemProps {
    role: 'user' | 'assistant';
    content?: string;
    result?: AnalysisResult;
}

export const MessageItem: React.FC<MessageItemProps> = ({ role, content, result }) => {
    const isUser = role === 'user';

    const getVerdictConfig = (verdict: string) => {
        switch (verdict) {
            case 'REAL':
                return {
                    color: '#00ff88',
                    gradient: 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)',
                    Icon: CheckCircle,
                    label: 'Real',
                    bg: 'rgba(0, 255, 136, 0.08)'
                };
            case 'FAKE':
                return {
                    color: '#ff3366',
                    gradient: 'linear-gradient(135deg, #ff3366 0%, #cc0044 100%)',
                    Icon: XCircle,
                    label: 'Fake',
                    bg: 'rgba(255, 51, 102, 0.08)'
                };
            case 'UNCERTAIN':
            default:
                return {
                    color: '#ffaa00',
                    gradient: 'linear-gradient(135deg, #ffaa00 0%, #ff8800 100%)',
                    Icon: HelpCircle,
                    label: 'Uncertain',
                    bg: 'rgba(255, 170, 0, 0.08)'
                };
        }
    };

    return (
        <div className={`flex gap-4 animate-fade-in w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
            {!isUser && (
                <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 hover-lift"
                    style={{
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)'
                    }}
                >
                    <Bot size={20} color="#fff" strokeWidth={2.5} />
                </div>
            )}

            <div
                className={`max-w-[80%] rounded-3xl glass-panel p-5 hover-lift ${isUser ? 'bg-white/5' : ''}`}
                style={{
                    borderTopRightRadius: isUser ? '8px' : '24px',
                    borderTopLeftRadius: isUser ? '24px' : '8px',
                    borderColor: isUser ? 'rgba(255,255,255,0.08)' : 'rgba(99, 102, 241, 0.2)'
                }}
            >
                {content && (
                    <div className="text-gray-200 leading-relaxed" style={{ fontSize: '15px' }}>
                        {content}
                    </div>
                )}

                {result && (
                    <div className="space-y-4">
                        {/* Verdict Card */}
                        {(() => {
                            const config = getVerdictConfig(result.verdict);
                            const Icon = config.Icon;
                            return (
                                <div
                                    className="rounded-2xl p-5 border"
                                    style={{
                                        background: config.bg,
                                        borderColor: config.color + '40'
                                    }}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                            style={{ background: config.gradient, boxShadow: `0 4px 20px ${config.color}40` }}
                                        >
                                            <Icon size={24} color="#fff" strokeWidth={2.5} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-2xl font-bold" style={{ color: config.color, fontWeight: 800 }}>
                                                {config.label}
                                            </h3>
                                            <div className="flex items-baseline gap-2 mt-0.5">
                                                <span className="text-xs text-gray-400 font-medium">Confidence</span>
                                                <span className="text-lg font-bold" style={{ color: config.color, fontFamily: 'monospace' }}>
                                                    {result.confidence}%
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Confidence Bar */}
                                    <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-1000 ease-out"
                                            style={{
                                                width: `${result.confidence}%`,
                                                background: config.gradient
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Analysis */}
                        <div className="text-gray-300 leading-relaxed text-sm">
                            {result.analysis}
                        </div>
                    </div>
                )}
            </div>

            {isUser && (
                <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                >
                    <User size={20} color="#fff" strokeWidth={2.5} />
                </div>
            )}
        </div>
    );
};
