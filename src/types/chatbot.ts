export interface ChatbotInputs {
  monthly_messages: number;
  avg_tokens_per_message: number;
  cost_per_1k_tokens: number;
  use_speech_to_text: boolean;
  audio_minutes: number;
  cost_per_audio_minute: number;
  use_images: boolean;
  image_count: number;
  cost_per_image: number;
  use_whatsapp: boolean;
  whatsapp_conversations: number;
  whatsapp_cost_per_conversation: number;
}

export interface ChatbotResult {
  tokens_cost: number;
  audio_cost: number;
  images_cost: number;
  whatsapp_cost: number;
  total: number;
  total_tokens: number;
}
