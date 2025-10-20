import type { ChatbotInputs, ChatbotResult } from "@/types/chatbot";

export function calculateChatbotCost(inputs: ChatbotInputs): ChatbotResult {
  // Cálculo de tokens
  const total_tokens = inputs.monthly_messages * inputs.avg_tokens_per_message;
  const tokens_cost = (total_tokens / 1000) * inputs.cost_per_1k_tokens;

  // Cálculo de audio (Speech-to-Text)
  const audio_cost = inputs.use_speech_to_text 
    ? inputs.audio_minutes * inputs.cost_per_audio_minute 
    : 0;

  // Cálculo de imágenes
  const images_cost = inputs.use_images 
    ? inputs.image_count * inputs.cost_per_image 
    : 0;

  // Cálculo de WhatsApp API
  const whatsapp_cost = inputs.use_whatsapp 
    ? inputs.whatsapp_conversations * inputs.whatsapp_cost_per_conversation 
    : 0;

  // Total sin markup
  const total = tokens_cost + audio_cost + images_cost + whatsapp_cost;

  return {
    tokens_cost,
    audio_cost,
    images_cost,
    whatsapp_cost,
    total,
    total_tokens,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("es-US").format(value);
}
