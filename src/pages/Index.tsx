import { useState, useEffect } from "react";
import { Calculator } from "lucide-react";
import { InputsPanel } from "@/components/calculator/InputsPanel";
import { ResultsPanel } from "@/components/calculator/ResultsPanel";
import { loadPricing, calculateCost } from "@/utils/calculator";
import { CalculatorInputs, Pricing } from "@/types/calculator";

const defaultInputs: CalculatorInputs = {
  country: "US",
  calls_per_month: 1000,
  minutes_per_call: 4,
  bot_talk_ratio: 0.55,
  scenario: "ultravox_plus_eleven",
  twilio: {
    recording: true,
    transcription: false,
    dids: { US: 1, PE: 0 },
  },
  ultravox: {
    model_id: "uvx_standard",
    recording: false,
    transcription: false,
  },
  elevenlabs: {
    voice_tts_id: "ele_tts_std",
    use_agents: false,
    realtime_model_id: "ele_rt_base",
    agents_plan_id: "agents_creator",
    llm_backend: "google_flash",
  },
};

const Index = () => {
  const [pricing, setPricing] = useState<Pricing | null>(null);
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPricing()
      .then(setPricing)
      .catch((error) => {
        console.error("Error loading pricing:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !pricing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Calculator className="h-12 w-12 animate-pulse text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando calculadora...</p>
        </div>
      </div>
    );
  }

  const result = calculateCost(inputs, pricing);

  return (
    <div className="min-h-screen bg-[var(--gradient-subtle)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-[var(--gradient-primary)]">
              <Calculator className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Calculadora de Costos
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estima los costos mensuales de tu call bot con Twilio, Ultravox y ElevenLabs
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <InputsPanel inputs={inputs} pricing={pricing} onChange={setInputs} />
          </div>
          <div className="lg:sticky lg:top-8 h-fit">
            <ResultsPanel result={result} inputs={inputs} />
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

export default Index;
