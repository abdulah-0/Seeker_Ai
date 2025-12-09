export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  reasoning_details?: any;
}

export interface ChatResponse {
  message: Message;
  reasoning_details?: any; // Raw reasoning if needed separately
}

const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export const sendMessage = async (messages: Message[]): Promise<Message> => {
  if (!API_KEY) {
    throw new Error("Missing VITE_OPENROUTER_API_KEY in .env");
  }

  // Ensure the model is correct as per instructions
  const model = "openai/gpt-oss-120b"; // Corrected model name without :free suffix

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
      // Include HTTP Referer and X-Title for OpenRouter rankings (good practice)
      "HTTP-Referer": "http://localhost:5173",
      "X-Title": "Fake News Detector"
    },
    body: JSON.stringify({
      model,
      messages,
      reasoning: { enabled: true }
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || "Failed to fetch response");
  }

  const result = await response.json();
  const choice = result.choices[0];

  // The assistant message might have reasoning_details
  const assistantMessage: Message = {
    role: 'assistant',
    content: choice.message.content,
    reasoning_details: choice.message.reasoning_details
  };

  return assistantMessage;
};
