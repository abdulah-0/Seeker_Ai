import React, { useState, type KeyboardEvent } from 'react';
import { Send } from 'lucide-react';

interface InputAreaProps {
    onSend: (text: string) => void;
    disabled: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend, disabled }) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (input.trim() && !disabled) {
            onSend(input);
            setInput('');
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <div
                className="glass-panel hover-lift"
                style={{
                    width: '100%',
                    borderRadius: '1.5rem',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'flex-end',
                    gap: '0.75rem',
                    borderColor: input.trim() ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.06)',
                    boxShadow: input.trim() ? '0 0 30px rgba(99, 102, 241, 0.15)' : 'var(--shadow-card)',
                    transition: 'all 0.2s ease'
                }}
            >
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Paste news text, article, or claim here..."
                    disabled={disabled}
                    style={{
                        width: '100%',
                        background: 'transparent',
                        color: 'white',
                        border: 'none',
                        outline: 'none',
                        resize: 'none',
                        padding: '1rem',
                        minHeight: '120px',
                        maxHeight: '300px',
                        fontSize: '15px',
                        lineHeight: '1.6',
                        fontFamily: 'var(--font-family)'
                    }}
                    className="placeholder-gray-500"
                    rows={4}
                />
                <button
                    onClick={handleSend}
                    disabled={disabled || !input.trim()}
                    className="hover-lift"
                    style={{
                        padding: '1.25rem',
                        borderRadius: '1rem',
                        border: 'none',
                        cursor: disabled || !input.trim() ? 'not-allowed' : 'pointer',
                        background: input.trim() && !disabled
                            ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                            : 'rgba(255, 255, 255, 0.05)',
                        opacity: disabled || !input.trim() ? 0.4 : 1,
                        boxShadow: input.trim() && !disabled ? '0 4px 20px rgba(99, 102, 241, 0.4)' : 'none',
                        transition: 'all 0.2s ease',
                        flexShrink: 0,
                        marginBottom: '0.25rem'
                    }}
                >
                    <Send size={22} color="#fff" strokeWidth={2.5} />
                </button>
            </div>
        </div>
    );
};
