import { useState } from "react";
import { Bot } from "lucide-react";
import { ChatbotInputsPanel } from "@/components/chatbot/InputsPanel";
import { ChatbotResultsPanel } from "@/components/chatbot/ResultsPanel";
import { ChatbotInputs, ChatbotResult } from "@/types/chatbot";
import { calculateChatbotCost } from "@/utils/chatbot";

const defaultInputs: ChatbotInputs = {
  monthly_messages: 10000,
  avg_tokens_per_message: 300, // Promedio realista: ~150 input + ~150 output
  cost_per_1k_tokens: 0.00625, // GPT-4o promedio (40% input $0.0025, 60% output $0.01)
  use_speech_to_text: false,
  audio_minutes: 0,
  cost_per_audio_minute: 0.006, // Whisper API
  use_images: false,
  image_count: 0,
  cost_per_image: 0.01, // GPT-4 Vision baja resolución
  use_whatsapp: false,
  whatsapp_conversations: 0,
  whatsapp_cost_per_conversation: 0.009, // Utilidad LATAM
};

const Chatbots = () => {
  const [inputs, setInputs] = useState<ChatbotInputs>(defaultInputs);

  const result: ChatbotResult = calculateChatbotCost(inputs);

  return (
    <div className="min-h-screen bg-[var(--gradient-subtle)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-[var(--gradient-primary)]">
              <Bot className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Calculadora Chatbots IA
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estima los costos mensuales de tu chatbot con WhatsApp API, modelos de IA y herramientas adicionales
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <ChatbotInputsPanel inputs={inputs} onChange={setInputs} />
          </div>
          <div className="lg:sticky lg:top-8 h-fit">
            <ChatbotResultsPanel result={result} inputs={inputs} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Los precios pueden variar. Consulta la documentación oficial de cada proveedor para información
            actualizada.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chatbots;
