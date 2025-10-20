import { CalculationResult } from "@/types/calculator";
import { formatCurrency } from "@/utils/calculator";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ResultsPanelProps {
  result: CalculationResult;
  inputs: any;
}

export function ResultsPanel({ result, inputs }: ResultsPanelProps) {
  const handleCopyJSON = () => {
    const exportData = {
      inputs,
      results: result,
    };
    navigator.clipboard.writeText(JSON.stringify(exportData, null, 2));
    toast({
      title: "Copiado",
      description: "Los resultados han sido copiados al portapapeles",
    });
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">Resultados</h2>
          <Button onClick={handleCopyJSON} variant="outline" size="sm" className="gap-2">
            <Copy className="h-4 w-4" />
            Copiar JSON
          </Button>
        </div>

        <div className="space-y-6">
          {/* KPIs principales */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-card">
              <div className="text-sm text-muted-foreground mb-1">Minutos Totales/Mes</div>
              <div className="text-2xl font-bold text-primary">{result.minutes_month.toFixed(0)}</div>
            </div>
            <div className="p-4 rounded-lg bg-card">
              <div className="text-sm text-muted-foreground mb-1">Minutos Bot/Mes</div>
              <div className="text-2xl font-bold text-accent">{result.minutes_bot.toFixed(0)}</div>
            </div>
          </div>

          {/* Desglose por proveedor */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Desglose por Proveedor</h3>
            
            {/* Twilio */}
            <Card className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-foreground">Twilio</span>
                <span className="font-bold text-primary">{formatCurrency(result.twilio.total)}</span>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                {result.twilio.base > 0 && (
                  <div className="flex justify-between">
                    <span>Base mensual</span>
                    <span>{formatCurrency(result.twilio.base)}</span>
                  </div>
                )}
                {result.twilio.dids > 0 && (
                  <div className="flex justify-between">
                    <span>DIDs</span>
                    <span>{formatCurrency(result.twilio.dids)}</span>
                  </div>
                )}
                {result.twilio.recording > 0 && (
                  <div className="flex justify-between">
                    <span>Grabación</span>
                    <span>{formatCurrency(result.twilio.recording)}</span>
                  </div>
                )}
                {result.twilio.transcription > 0 && (
                  <div className="flex justify-between">
                    <span>Transcripción</span>
                    <span>{formatCurrency(result.twilio.transcription)}</span>
                  </div>
                )}
              </div>
            </Card>

            {/* Scenario costs */}
            <Card className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-foreground">
                  {inputs.scenario === "ultravox_plus_eleven" ? "Ultravox + ElevenLabs" : "ElevenLabs"}
                </span>
                <span className="font-bold text-primary">{formatCurrency(result.scenario_costs.total)}</span>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                {result.scenario_costs.ultravox !== undefined && (
                  <div className="flex justify-between">
                    <span>Ultravox (minutos)</span>
                    <span>{formatCurrency(result.scenario_costs.ultravox)}</span>
                  </div>
                )}
                {result.scenario_costs.ultravox_recording !== undefined && result.scenario_costs.ultravox_recording > 0 && (
                  <div className="flex justify-between">
                    <span>Ultravox grabación</span>
                    <span>{formatCurrency(result.scenario_costs.ultravox_recording)}</span>
                  </div>
                )}
                {result.scenario_costs.ultravox_transcription !== undefined && result.scenario_costs.ultravox_transcription > 0 && (
                  <div className="flex justify-between">
                    <span>Ultravox transcripción</span>
                    <span>{formatCurrency(result.scenario_costs.ultravox_transcription)}</span>
                  </div>
                )}
                {result.scenario_costs.eleven_tts !== undefined && (
                  <div className="flex justify-between">
                    <span>ElevenLabs TTS</span>
                    <span>{formatCurrency(result.scenario_costs.eleven_tts)}</span>
                  </div>
                )}
                {result.scenario_costs.eleven_realtime !== undefined && (
                  <div className="flex justify-between">
                    <span>ElevenLabs Real-time</span>
                    <span>{formatCurrency(result.scenario_costs.eleven_realtime)}</span>
                  </div>
                )}
                {result.scenario_costs.eleven_agents !== undefined && (
                  <div className="flex justify-between">
                    <span>ElevenLabs Agents</span>
                    <span>{formatCurrency(result.scenario_costs.eleven_agents)}</span>
                  </div>
                )}
                {result.scenario_costs.llm_backend > 0 && (
                  <div className="flex justify-between">
                    <span>LLM Backend</span>
                    <span>{formatCurrency(result.scenario_costs.llm_backend)}</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Total */}
          <div className="pt-4 border-t border-border">
            <div className="flex justify-between text-xl font-bold text-primary">
              <span>Costo Total Mensual</span>
              <span>{formatCurrency(result.grand_total)}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
