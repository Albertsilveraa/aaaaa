import type { Pricing, CalculatorInputs, CalculationResult } from "@/types/calculator";

export async function loadPricing(): Promise<Pricing> {
  const response = await fetch("/pricing.json");
  if (!response.ok) {
    throw new Error("Failed to load pricing data");
  }
  return response.json();
}

export function calculateCost(inputs: CalculatorInputs, pricing: Pricing): CalculationResult {
  // Base calculations
  const MIN_TOTALES = inputs.calls_per_month * inputs.minutes_per_call;
  const MIN_BOT = MIN_TOTALES * inputs.bot_talk_ratio;

  // Twilio costs
  const TWILIO_BASE = pricing.twilio.monthly_base;
  const TWILIO_DIDS =
    inputs.twilio.dids.US * pricing.twilio.did_mrc.US +
    inputs.twilio.dids.PE * pricing.twilio.did_mrc.PE;
  const TW_RECORD = MIN_TOTALES * (inputs.twilio.recording ? pricing.twilio.recording_per_min : 0);
  const TW_TRANSCR = MIN_TOTALES * (inputs.twilio.transcription ? pricing.twilio.transcription_per_min : 0);
  const COSTO_TWILIO = TWILIO_BASE + TWILIO_DIDS + TW_RECORD + TW_TRANSCR;

  let COSTO_ESCENARIO = 0;
  const scenario_costs: CalculationResult["scenario_costs"] = {
    llm_backend: 0,
    total: 0,
  };

  if (inputs.scenario === "ultravox_plus_eleven") {
    // Ultravox + ElevenLabs TTS
    const ultravox_model = pricing.ultravox.models.find((m) => m.id === inputs.ultravox.model_id);
    const COSTO_ULTRAVOX = MIN_TOTALES * (ultravox_model?.per_min || 0);
    const UVX_RECORD = MIN_TOTALES * (inputs.ultravox.recording ? pricing.ultravox.recording_per_min : 0);
    const UVX_TRANSCR = MIN_TOTALES * (inputs.ultravox.transcription ? pricing.ultravox.transcription_per_min : 0);

    const eleven_tts = pricing.elevenlabs.voices_tts.find((v) => v.id === inputs.elevenlabs.voice_tts_id);
    const COSTO_ELE_TTS = MIN_BOT * (eleven_tts?.per_min_spoken || 0);

    scenario_costs.ultravox = COSTO_ULTRAVOX;
    scenario_costs.ultravox_recording = UVX_RECORD;
    scenario_costs.ultravox_transcription = UVX_TRANSCR;
    scenario_costs.eleven_tts = COSTO_ELE_TTS;
    COSTO_ESCENARIO = COSTO_ULTRAVOX + UVX_RECORD + UVX_TRANSCR + COSTO_ELE_TTS;
  } else {
    // ElevenLabs Solo
    if (inputs.elevenlabs.use_agents) {
      // Agents mode
      const plan = pricing.elevenlabs.agents.plans.find((p) => p.id === inputs.elevenlabs.agents_plan_id);
      if (plan) {
        const MIN_OVER = Math.max(0, MIN_TOTALES - plan.included_mins);
        const COSTO_ELE_AG = plan.monthly_fee + MIN_OVER * plan.overage_per_min;
        scenario_costs.eleven_agents = COSTO_ELE_AG;
        COSTO_ESCENARIO = COSTO_ELE_AG;
      }
    } else {
      // Real-time mode
      const rt_model = pricing.elevenlabs.realtime_models.find((m) => m.id === inputs.elevenlabs.realtime_model_id);
      const COSTO_ELE_RT = MIN_TOTALES * (rt_model?.per_min || 0);
      scenario_costs.eleven_realtime = COSTO_ELE_RT;
      COSTO_ESCENARIO = COSTO_ELE_RT;
    }

    // LLM backend cost
    const llm = pricing.elevenlabs.agents.llm_backends.find((l) => l.id === inputs.elevenlabs.llm_backend);
    const COSTO_LLM = MIN_TOTALES * (llm?.per_min || 0);
    scenario_costs.llm_backend = COSTO_LLM;
    COSTO_ESCENARIO += COSTO_LLM;
  }

  scenario_costs.total = COSTO_ESCENARIO;

  const TOTAL = COSTO_TWILIO + COSTO_ESCENARIO;

  return {
    minutes_month: MIN_TOTALES,
    minutes_bot: MIN_BOT,
    twilio: {
      base: TWILIO_BASE,
      dids: TWILIO_DIDS,
      recording: TW_RECORD,
      transcription: TW_TRANSCR,
      total: COSTO_TWILIO,
    },
    scenario_costs,
    grand_total: TOTAL,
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
