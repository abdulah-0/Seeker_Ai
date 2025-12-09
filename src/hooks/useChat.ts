import { useState } from 'react';
import { sendMessage, type Message } from '../api/chat';

export interface AnalysisResult {
    verdict: 'REAL' | 'FAKE' | 'UNCERTAIN';
    confidence: number;
    // analysis is the explanation
    analysis: string;
}

const SYSTEM_PROMPT = `You are an advanced AI Real/Fake News Detector. 
Your task is to analyze the text provided by the user and determine its veracity.
You must return your final answer in strict JSON format with the following structure:
{
  "verdict": "REAL" | "FAKE" | "UNCERTAIN",
  "confidence": number, // 0 to 100
  "analysis": "A concise explanation of why you reached this verdict."
}
Do not output any markdown formatting or explanations outside the JSON object. Just the JSON.`;

export const useChat = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [step, setStep] = useState<string>(''); // For showing "Analyzing..." vs "Double checking..."

    const analyzeNews = async (text: string) => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            setStep('Initial Analysis...');

            const messages: Message[] = [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: text }
            ];

            // 1. First Pass
            const firstResponse = await sendMessage(messages);

            setStep('Refining Verdict (Deep Reasoning)...');

            // 2. Second Pass (Deep Reasoning enforcement)
            const refinedMessages: Message[] = [
                ...messages,
                firstResponse, // Includes reasoning_details if supported/provided
                { role: 'user', content: "Are you sure? Think carefully. Please provide your final validated answer in the same JSON format." }
            ];

            const finalResponse = await sendMessage(refinedMessages);

            // Parse JSON
            let content = finalResponse.content;
            // Strip markdown code blocks if present
            content = content.replace(/```json/g, '').replace(/```/g, '').trim();

            try {
                const parsed = JSON.parse(content);
                if (parsed.verdict && typeof parsed.confidence === 'number' && parsed.analysis) {
                    setResult(parsed as AnalysisResult);
                } else {
                    throw new Error("Invalid JSON structure");
                }
            } catch (e) {
                console.error("JSON Parse Error", e);
                // Fallback or retry? For now, just show raw content as analysis if possible, but it breaks the UI.
                // Let's try to extract from the first response if the second failed? 
                // Or just display error.
                throw new Error("Failed to parse AI response. Please try again.");
            }

        } catch (err: any) {
            setError(err.message || "An unexpected error occurred");
        } finally {
            setLoading(false);
            setStep('');
        }
    };

    return { analyzeNews, loading, result, error, step };
};
