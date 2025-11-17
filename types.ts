
export interface Car {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  brand: string;
  images: string[];
  tagline: string;
  overview: string;
  performance: string;
  features?: string[];
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface StoryboardScene {
    prompt: string;
    imageUrl: string;
}