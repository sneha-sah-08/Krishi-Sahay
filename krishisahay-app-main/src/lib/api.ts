import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  steps?: string[];
  confidence?: number;
  suggestions?: string[];
}

// Mock responses for demo
const mockResponses: Record<string, { content: string; steps: string[]; confidence: number; suggestions: string[] }> = {
  default: {
    content: "Based on your query, here's what I recommend for your crop. Ensure proper irrigation and use organic fertilizers for best results.",
    steps: [
      "Check soil moisture levels daily",
      "Apply neem-based organic pesticide",
      "Ensure 6-8 hours of sunlight",
      "Water early morning or late evening",
    ],
    confidence: 87,
    suggestions: [
      "What fertilizer should I use?",
      "How to prevent pest attacks?",
      "Best time to harvest?",
    ],
  },
};

export async function sendChatMessage(message: string): Promise<ChatMessage> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

  const response = mockResponses.default;

  return {
    id: Date.now().toString(),
    role: 'assistant',
    content: response.content,
    timestamp: new Date(),
    steps: response.steps,
    confidence: response.confidence,
    suggestions: response.suggestions,
  };
}

export async function analyzeCropImage(_file: File): Promise<{
  disease: string;
  description: string;
  treatment: string[];
  confidence: number;
}> {
  await new Promise((resolve) => setTimeout(resolve, 2500));

  return {
    disease: "Leaf Blight",
    description: "Early signs of bacterial leaf blight detected. This is common in rice and wheat crops during humid conditions.",
    treatment: [
      "Remove and destroy affected leaves",
      "Apply copper-based fungicide",
      "Improve air circulation between plants",
      "Avoid overhead irrigation",
    ],
    confidence: 82,
  };
}

export default api;
