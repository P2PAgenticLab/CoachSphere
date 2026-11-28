import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { gateway, type LanguageModel } from "ai";

export type AiProviderName = "gateway" | "openai" | "anthropic";

export type AiConfig =
  | {
      mode: "demo";
      provider: "demo";
      modelId: null;
      reason: string;
    }
  | {
      mode: "live";
      provider: AiProviderName;
      modelId: string;
      model: LanguageModel;
      reason: null;
    };

const DEFAULT_GATEWAY_MODEL = "openai/gpt-5.4-mini";
const DEFAULT_OPENAI_MODEL = "gpt-5.4-mini";
const DEFAULT_ANTHROPIC_MODEL = "claude-haiku-4-5";

export function resolveAiConfig(env: NodeJS.ProcessEnv = process.env): AiConfig {
  const requested = env.LLM_PROVIDER?.trim().toLowerCase();
  const gatewayReady = Boolean(env.AI_GATEWAY_API_KEY || env.VERCEL_OIDC_TOKEN);
  const openaiReady = Boolean(env.OPENAI_API_KEY);
  const anthropicReady = Boolean(env.ANTHROPIC_API_KEY);

  if (requested === "demo" || requested === "mock") {
    return demo("LLM_PROVIDER is set to demo.");
  }

  const provider = chooseProvider(requested, { gatewayReady, openaiReady, anthropicReady });
  if (!provider) {
    return demo("No AI Gateway, OpenAI, or Anthropic credential is set.");
  }

  if (provider === "gateway") {
    const modelId = env.LLM_MODEL?.trim() || DEFAULT_GATEWAY_MODEL;
    return {
      mode: "live",
      provider,
      modelId,
      model: gateway(modelId),
      reason: null,
    };
  }

  if (provider === "openai") {
    const modelId = stripProviderPrefix(env.LLM_MODEL?.trim() || DEFAULT_OPENAI_MODEL, "openai");
    return {
      mode: "live",
      provider,
      modelId,
      model: createOpenAI({ apiKey: env.OPENAI_API_KEY })(modelId),
      reason: null,
    };
  }

  const modelId = stripProviderPrefix(env.LLM_MODEL?.trim() || DEFAULT_ANTHROPIC_MODEL, "anthropic");
  return {
    mode: "live",
    provider,
    modelId,
    model: createAnthropic({ apiKey: env.ANTHROPIC_API_KEY })(modelId),
    reason: null,
  };
}

export function publicAiStatus(config: AiConfig) {
  return {
    mode: config.mode,
    provider: config.provider,
    model: config.modelId,
    reason: config.mode === "demo" ? config.reason : null,
  };
}

function chooseProvider(
  requested: string | undefined,
  ready: { gatewayReady: boolean; openaiReady: boolean; anthropicReady: boolean },
): AiProviderName | null {
  if (requested === "gateway") return ready.gatewayReady ? "gateway" : null;
  if (requested === "openai") return ready.openaiReady ? "openai" : null;
  if (requested === "anthropic") return ready.anthropicReady ? "anthropic" : null;
  if (requested && requested !== "demo" && requested !== "mock") return null;

  if (ready.gatewayReady) return "gateway";
  if (ready.openaiReady) return "openai";
  if (ready.anthropicReady) return "anthropic";
  return null;
}

function stripProviderPrefix(modelId: string, provider: "openai" | "anthropic"): string {
  const prefix = `${provider}/`;
  return modelId.startsWith(prefix) ? modelId.slice(prefix.length) : modelId;
}

function demo(reason: string): AiConfig {
  return { mode: "demo", provider: "demo", modelId: null, reason };
}
