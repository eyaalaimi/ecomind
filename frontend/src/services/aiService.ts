const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Debug log to verify API key is loaded
console.log('Groq API Key loaded:', API_KEY ? 'Yes' : 'No');

export const sendMessageToAI = async (message: string, history: { role: "user" | "model"; parts: string }[]) => {
    if (!API_KEY) {
        return "I am a functional AI chatbot, but I need an API Key to think! Please add VITE_GROQ_API_KEY to your .env file to unlock my full potential.";
    }

    try {
        // Convert history format from Gemini format to Groq format
        // Groq uses "assistant" instead of "model" for the AI role
        const messages = history.map((msg) => ({
            role: msg.role === "model" ? "assistant" : msg.role,
            content: msg.parts
        }));

        // Add the current user message
        messages.push({
            role: "user",
            content: message
        });

        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant', // Free and fast model from Groq
                messages: messages,
                temperature: 0.7,
                max_tokens: 1024
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || "I apologize, but I didn't receive a valid response.";
    } catch (error: any) {
        console.error("Error communicating with AI:", error);
        return `I'm having trouble connecting. Error: ${error.message || "Unknown error"}. Please check your API key and connection.`;
    }
};