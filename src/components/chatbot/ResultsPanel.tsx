import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { ChatbotInputs, ChatbotResult } from "@/types/chatbot";
import { formatCurrency, formatNumber } from "@/utils/chatbot";
import { useToast } from "@/hooks/use-toast";

interface Props {
  result: ChatbotResult;
  inputs: ChatbotInputs;
}

export function ChatbotResultsPanel({ result, inputs }: Props) {
  const { toast } = useToast();

  const handleCopyJSON = () => {
    const data = { inputs, result };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast({
      title: "JSON copiado",
      description: "Los datos han sido copiados al portapapeles",
    });
  };

  return (
    <Card className="shadow-xl border-2">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">Resultados</CardTitle>
            <CardDescription>Costo mensual estimado</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={handleCopyJSON}>
            <Copy className="mr-2 h-4 w-4" />
            Copiar JSON
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* Total destacado */}
        <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/30">
          <p className="text-sm text-muted-foreground mb-1">Costo Total Mensual</p>
          <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {formatCurrency(result.total)}
          </p>
        </div>

        {/* Desglose */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg border-b pb-2">Desglose de Costos</h3>

          {/* Tokens */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium">🤖 Tokens del Modelo</p>
              <p className="text-xs text-muted-foreground">
                {formatNumber(result.total_tokens)} tokens totales
              </p>
            </div>
            <p className="font-semibold">{formatCurrency(result.tokens_cost)}</p>
          </div>

          {/* Audio */}
          {inputs.use_speech_to_text && (
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">🎤 Speech-to-Text</p>
                <p className="text-xs text-muted-foreground">
                  {inputs.audio_minutes} minutos
                </p>
              </div>
              <p className="font-semibold">{formatCurrency(result.audio_cost)}</p>
            </div>
          )}

          {/* Imágenes */}
          {inputs.use_images && (
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">🖼️ Procesamiento de Imágenes</p>
                <p className="text-xs text-muted-foreground">
                  {formatNumber(inputs.image_count)} imágenes
                </p>
              </div>
              <p className="font-semibold">{formatCurrency(result.images_cost)}</p>
            </div>
          )}

          {/* WhatsApp */}
          {inputs.use_whatsapp && (
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">💬 WhatsApp Business API</p>
                <p className="text-xs text-muted-foreground">
                  {formatNumber(inputs.whatsapp_conversations)} conversaciones
                </p>
              </div>
              <p className="font-semibold">{formatCurrency(result.whatsapp_cost)}</p>
            </div>
          )}
        </div>

        {/* Total */}
        <div className="space-y-2 pt-4 border-t">
          <div className="flex items-center justify-between text-lg font-bold">
            <span>Costo Total</span>
            <span className="text-primary">{formatCurrency(result.total)}</span>
          </div>
        </div>

        {/* Info adicional */}
        <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
          <p className="font-semibold mb-1">💡 Información</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Mensajes mensuales: {formatNumber(inputs.monthly_messages)}</li>
            <li>Tokens promedio por mensaje: {inputs.avg_tokens_per_message}</li>
            <li>Costo por 1K tokens: {formatCurrency(inputs.cost_per_1k_tokens)}</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
