import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
console.log('API Key:', API_KEY); // Debug log to verify API key is loaded
console.log('Test:', import.meta.env.VITE_TEST); // Debug log for test variable

let genAI: GoogleGenerativeAI | null = null;
let model: any = null;

if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
}

export const sendMessageToAI = async (message: string, history: { role: "user" | "model"; parts: string }[]) => {
    if (!API_KEY) {
        return "I am a functional AI chatbot, but I need an API Key to think! Please add VITE_GEMINI_API_KEY to your .env file to unlock my full potential.";
    }

    try {
        const chat = model.startChat({
            history: history.map((msg) => ({
                role: msg.role,
                parts: [{ text: msg.parts }],
            })),
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        return response.text();
    } catch (error: any) {
        console.error("Error communicating with AI:", error);
        return `I'm having trouble connecting. Error: ${error.message || "Unknown error"}. Please check your API key and connection.`;
    }
};