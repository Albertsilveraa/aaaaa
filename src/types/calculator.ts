export interface Pricing {
  twilio: {
    monthly_base: number;
    did_mrc: { US: number; PE: number };
    recording_per_min: number;
    transcription_per_min: number;
  };
  ultravox: {
    models: Array<{ id: string; name: string; per_min: number }>;
    recording_per_min: number;
    transcription_per_min: number;
  };
  elevenlabs: {
    voices_tts: Array<{ id: string; name: string; per_min_spoken: number }>;
    realtime_models: Array<{ id: string; name: string; per_min: number }>;
    agents: {
      plans: Array<{
        id: string;
        name: string;
        monthly_fee: number;
        included_mins: number;
        overage_per_min: number;
      }>;
      llm_backends: Array<{ id: string; name: string; per_min: number }>;
    };
  };
}

export interface CalculatorInputs {
  country: "US" | "PE";
  calls_per_month: number;
  minutes_per_call: number;
  bot_talk_ratio: number;
  scenario: "ultravox_plus_eleven" | "eleven_only";
  twilio: {
    recording: boolean;
    transcription: boolean;
    dids: { US: number; PE: number };
  };
  ultravox: {
    model_id: string;
    recording: boolean;
    transcription: boolean;
  };
  elevenlabs: {
    voice_tts_id: string;
    use_agents: boolean;
    realtime_model_id: string;
    agents_plan_id: string;
    llm_backend: string;
  };
}

export interface CalculationResult {
  minutes_month: number;
  minutes_bot: number;
  twilio: {
    base: number;
    dids: number;
    recording: number;
    transcription: number;
    total: number;
  };
  scenario_costs: {
    ultravox?: number;
    ultravox_recording?: number;
    ultravox_transcription?: number;
    eleven_tts?: number;
    eleven_realtime?: number;
    eleven_agents?: number;
    llm_backend: number;
    total: number;
  };
  grand_total: number;
}
