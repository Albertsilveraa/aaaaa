import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { ChatbotInputs } from "@/types/chatbot";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  inputs: ChatbotInputs;
  onChange: (inputs: ChatbotInputs) => void;
}

export function ChatbotInputsPanel({ inputs, onChange }: Props) {
  const update = (partial: Partial<ChatbotInputs>) => {
    onChange({ ...inputs, ...partial });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Configuración del Chatbot</CardTitle>
        <CardDescription>
          Define los parámetros de uso de tu chatbot de IA
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={["basic", "ai", "extras"]} className="space-y-2">
          {/* Configuración Básica */}
          <AccordionItem value="basic" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">📊 Configuración Básica</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="monthly_messages">Mensajes por mes</Label>
                <Input
                  id="monthly_messages"
                  type="number"
                  min="0"
                  value={inputs.monthly_messages}
                  onChange={(e) => update({ monthly_messages: Number(e.target.value) })}
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Modelo de IA */}
          <AccordionItem value="ai" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">🤖 Modelo de IA</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="avg_tokens">Tokens promedio por mensaje</Label>
                <Input
                  id="avg_tokens"
                  type="number"
                  min="0"
                  value={inputs.avg_tokens_per_message}
                  onChange={(e) => update({ avg_tokens_per_message: Number(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cost_token">Costo promedio por 1K tokens (USD)</Label>
                <Input
                  id="cost_token"
                  type="number"
                  min="0"
                  step="0.0001"
                  value={inputs.cost_per_1k_tokens}
                  onChange={(e) => update({ cost_per_1k_tokens: Number(e.target.value) })}
                />
                <p className="text-xs text-muted-foreground">
                  GPT-4o: ~$0.00625 | GPT-4o mini: ~$0.000375 | GPT-3.5: ~$0.001 | Claude 3.5 Sonnet: ~$0.009
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Extras */}
          <AccordionItem value="extras" className="border rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold">🎯 Funcionalidades Extras</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-6 pt-4">
              {/* Speech-to-Text */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="use_stt"
                    checked={inputs.use_speech_to_text}
                    onCheckedChange={(checked) => update({ use_speech_to_text: checked === true })}
                  />
                  <Label htmlFor="use_stt" className="font-semibold cursor-pointer">
                    Speech-to-Text (Whisper u otro)
                  </Label>
                </div>

                {inputs.use_speech_to_text && (
                  <div className="ml-6 space-y-3 animate-in fade-in-50">
                    <div className="space-y-2">
                      <Label htmlFor="audio_minutes">Minutos de audio por mes</Label>
                      <Input
                        id="audio_minutes"
                        type="number"
                        min="0"
                        value={inputs.audio_minutes}
                        onChange={(e) => update({ audio_minutes: Number(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cost_audio">Costo por minuto (USD)</Label>
                      <Input
                        id="cost_audio"
                        type="number"
                        min="0"
                        step="0.001"
                        value={inputs.cost_per_audio_minute}
                        onChange={(e) => update({ cost_per_audio_minute: Number(e.target.value) })}
                      />
                      <p className="text-xs text-muted-foreground">
                        Whisper API: $0.006/min
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Imágenes */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="use_images"
                    checked={inputs.use_images}
                    onCheckedChange={(checked) => update({ use_images: checked === true })}
                  />
                  <Label htmlFor="use_images" className="font-semibold cursor-pointer">
                    Procesamiento de Imágenes
                  </Label>
                </div>

                {inputs.use_images && (
                  <div className="ml-6 space-y-3 animate-in fade-in-50">
                    <div className="space-y-2">
                      <Label htmlFor="image_count">Imágenes procesadas por mes</Label>
                      <Input
                        id="image_count"
                        type="number"
                        min="0"
                        value={inputs.image_count}
                        onChange={(e) => update({ image_count: Number(e.target.value) })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cost_image">Costo por imagen (USD)</Label>
                      <Input
                        id="cost_image"
                        type="number"
                        min="0"
                        step="0.001"
                        value={inputs.cost_per_image}
                        onChange={(e) => update({ cost_per_image: Number(e.target.value) })}
                      />
                      <p className="text-xs text-muted-foreground">
                        GPT-4 Vision: $0.01 (baja) - $0.03 (alta resolución)
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* WhatsApp API */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="use_whatsapp"
                    checked={inputs.use_whatsapp}
                    onCheckedChange={(checked) => update({ use_whatsapp: checked === true })}
                  />
                  <Label htmlFor="use_whatsapp" className="font-semibold cursor-pointer">
                    WhatsApp Business API
                  </Label>
                </div>

                {inputs.use_whatsapp && (
                  <div className="ml-6 space-y-3 animate-in fade-in-50">
                    <div className="space-y-2">
                      <Label htmlFor="whatsapp_conversations">Conversaciones por mes</Label>
                      <Input
                        id="whatsapp_conversations"
                        type="number"
                        min="0"
                        value={inputs.whatsapp_conversations}
                        onChange={(e) => update({ whatsapp_conversations: Number(e.target.value) })}
                      />
                      <p className="text-xs text-muted-foreground">
                        Una conversación = ventana de 24 horas
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="whatsapp_cost">Costo por conversación (USD)</Label>
                      <Input
                        id="whatsapp_cost"
                        type="number"
                        min="0"
                        step="0.0001"
                        value={inputs.whatsapp_cost_per_conversation}
                        onChange={(e) => update({ whatsapp_cost_per_conversation: Number(e.target.value) })}
                      />
                      <p className="text-xs text-muted-foreground">
                        Marketing US: $0.0335 | Utilidad US: $0.011 | Servicio US: $0.008<br/>
                        Marketing LATAM: $0.0165 | Utilidad LATAM: $0.009 | Servicio LATAM: $0.004
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
