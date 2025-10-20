import { CalculatorInputs, Pricing } from "@/types/calculator";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";
import { HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface InputsPanelProps {
  inputs: CalculatorInputs;
  pricing: Pricing;
  onChange: (inputs: CalculatorInputs) => void;
}

export function InputsPanel({ inputs, pricing, onChange }: InputsPanelProps) {
  const updateInputs = (updates: Partial<CalculatorInputs>) => {
    onChange({ ...inputs, ...updates });
  };

  const updateNested = (section: keyof CalculatorInputs, updates: any) => {
    onChange({
      ...inputs,
      [section]: { ...(inputs[section] as any), ...updates },
    });
  };

  const handleTwilioRecordingChange = (checked: boolean) => {
    updateNested("twilio", { recording: checked });
    if (checked && inputs.ultravox.recording) {
      updateNested("ultravox", { recording: false });
    }
  };

  const handleTwilioTranscriptionChange = (checked: boolean) => {
    updateNested("twilio", { transcription: checked });
    if (checked && inputs.ultravox.transcription) {
      updateNested("ultravox", { transcription: false });
    }
  };

  const handleUltravoxRecordingChange = (checked: boolean) => {
    updateNested("ultravox", { recording: checked });
    if (checked && inputs.twilio.recording) {
      updateNested("twilio", { recording: false });
    }
  };

  const handleUltravoxTranscriptionChange = (checked: boolean) => {
    updateNested("ultravox", { transcription: checked });
    if (checked && inputs.twilio.transcription) {
      updateNested("twilio", { transcription: false });
    }
  };

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Configuración</h2>

          <div className="space-y-6">
            {/* Parámetros básicos */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="country">País</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Selecciona el país principal de operación</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Select value={inputs.country} onValueChange={(value: "US" | "PE") => updateInputs({ country: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="US">Estados Unidos</SelectItem>
                    <SelectItem value="PE">Perú</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="calls">Llamadas por mes</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Número estimado de llamadas mensuales</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="calls"
                  type="number"
                  min="0"
                  value={inputs.calls_per_month}
                  onChange={(e) => updateInputs({ calls_per_month: Math.max(0, parseFloat(e.target.value) || 0) })}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="minutes">Minutos por llamada</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Duración promedio de cada llamada</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="minutes"
                  type="number"
                  min="0"
                  step="0.1"
                  value={inputs.minutes_per_call}
                  onChange={(e) => updateInputs({ minutes_per_call: Math.max(0, parseFloat(e.target.value) || 0) })}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Label>Ratio de tiempo que habla el bot: {(inputs.bot_talk_ratio * 100).toFixed(0)}%</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Porcentaje del tiempo de llamada en que el bot habla (vs. escucha)</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Slider
                  value={[inputs.bot_talk_ratio * 100]}
                  onValueChange={(value) => updateInputs({ bot_talk_ratio: value[0] / 100 })}
                  min={0}
                  max={100}
                  step={5}
                />
              </div>

              <div className="space-y-2">
                <Label>Escenario</Label>
                <RadioGroup
                  value={inputs.scenario}
                  onValueChange={(value: "ultravox_plus_eleven" | "eleven_only") => updateInputs({ scenario: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ultravox_plus_eleven" id="ultravox" />
                    <Label htmlFor="ultravox" className="font-normal cursor-pointer">
                      Ultravox + ElevenLabs TTS
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="eleven_only" id="eleven" />
                    <Label htmlFor="eleven" className="font-normal cursor-pointer">
                      ElevenLabs Solo
                    </Label>
                  </div>
                </RadioGroup>
              </div>

            </div>
          </div>
        </Card>

        {/* Proveedores en acordeón */}
        <Accordion type="multiple" defaultValue={["twilio", "scenario"]} className="space-y-4">
          {/* Twilio */}
          <AccordionItem value="twilio" className="border-none">
            <Card className="overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <span className="text-lg font-semibold text-foreground">Twilio</span>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="tw-recording" className="cursor-pointer">
                        Grabación
                      </Label>
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Habilitar grabación de llamadas en Twilio</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Checkbox
                      id="tw-recording"
                      checked={inputs.twilio.recording}
                      onCheckedChange={handleTwilioRecordingChange}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="tw-transcription" className="cursor-pointer">
                        Transcripción
                      </Label>
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Habilitar transcripción de llamadas en Twilio</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Checkbox
                      id="tw-transcription"
                      checked={inputs.twilio.transcription}
                      onCheckedChange={handleTwilioTranscriptionChange}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dids-us">DIDs US</Label>
                      <Input
                        id="dids-us"
                        type="number"
                        min="0"
                        value={inputs.twilio.dids.US}
                        onChange={(e) =>
                          updateNested("twilio", {
                            dids: { ...inputs.twilio.dids, US: Math.max(0, parseInt(e.target.value) || 0) },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dids-pe">DIDs PE</Label>
                      <Input
                        id="dids-pe"
                        type="number"
                        min="0"
                        value={inputs.twilio.dids.PE}
                        onChange={(e) =>
                          updateNested("twilio", {
                            dids: { ...inputs.twilio.dids, PE: Math.max(0, parseInt(e.target.value) || 0) },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </Card>
          </AccordionItem>

          {/* Ultravox (solo si ultravox_plus_eleven) */}
          {inputs.scenario === "ultravox_plus_eleven" && (
            <AccordionItem value="ultravox" className="border-none">
              <Card className="overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <span className="text-lg font-semibold text-foreground">Ultravox</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="uvx-model">Modelo</Label>
                      <Select
                        value={inputs.ultravox.model_id}
                        onValueChange={(value) => updateNested("ultravox", { model_id: value })}
                      >
                        <SelectTrigger id="uvx-model">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {pricing.ultravox.models.map((model) => (
                            <SelectItem key={model.id} value={model.id}>
                              {model.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="uvx-recording" className="cursor-pointer">
                        Grabación
                      </Label>
                      <Checkbox
                        id="uvx-recording"
                        checked={inputs.ultravox.recording}
                        onCheckedChange={handleUltravoxRecordingChange}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="uvx-transcription" className="cursor-pointer">
                        Transcripción
                      </Label>
                      <Checkbox
                        id="uvx-transcription"
                        checked={inputs.ultravox.transcription}
                        onCheckedChange={handleUltravoxTranscriptionChange}
                      />
                    </div>
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>
          )}

          {/* ElevenLabs */}
          <AccordionItem value="scenario" className="border-none">
            <Card className="overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <span className="text-lg font-semibold text-foreground">ElevenLabs</span>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                <div className="space-y-4">
                  {inputs.scenario === "ultravox_plus_eleven" ? (
                    <div className="space-y-2">
                      <Label htmlFor="ele-voice">Voz TTS</Label>
                      <Select
                        value={inputs.elevenlabs.voice_tts_id}
                        onValueChange={(value) => updateNested("elevenlabs", { voice_tts_id: value })}
                      >
                        <SelectTrigger id="ele-voice">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {pricing.elevenlabs.voices_tts.map((voice) => (
                            <SelectItem key={voice.id} value={voice.id}>
                              {voice.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="use-agents" className="cursor-pointer">
                          Usar Agents
                        </Label>
                        <Switch
                          id="use-agents"
                          checked={inputs.elevenlabs.use_agents}
                          onCheckedChange={(checked) => updateNested("elevenlabs", { use_agents: checked })}
                        />
                      </div>

                      {inputs.elevenlabs.use_agents ? (
                        <div className="space-y-2">
                          <Label htmlFor="agents-plan">Plan Agents</Label>
                          <Select
                            value={inputs.elevenlabs.agents_plan_id}
                            onValueChange={(value) => updateNested("elevenlabs", { agents_plan_id: value })}
                          >
                            <SelectTrigger id="agents-plan">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {pricing.elevenlabs.agents.plans.map((plan) => (
                                <SelectItem key={plan.id} value={plan.id}>
                                  {plan.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Label htmlFor="rt-model">Modelo Real-time</Label>
                          <Select
                            value={inputs.elevenlabs.realtime_model_id}
                            onValueChange={(value) => updateNested("elevenlabs", { realtime_model_id: value })}
                          >
                            <SelectTrigger id="rt-model">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {pricing.elevenlabs.realtime_models.map((model) => (
                                <SelectItem key={model.id} value={model.id}>
                                  {model.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="llm-backend">LLM Backend</Label>
                        <Select
                          value={inputs.elevenlabs.llm_backend}
                          onValueChange={(value) => updateNested("elevenlabs", { llm_backend: value })}
                        >
                          <SelectTrigger id="llm-backend">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {pricing.elevenlabs.agents.llm_backends.map((backend) => (
                              <SelectItem key={backend.id} value={backend.id}>
                                {backend.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                </div>
              </AccordionContent>
            </Card>
          </AccordionItem>
        </Accordion>
      </div>
    </TooltipProvider>
  );
}
