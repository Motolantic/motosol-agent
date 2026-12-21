import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { defineAgent } from "eve";

const cloudflare = createOpenAICompatible({
  name: "cloudflare-workers-ai",
  baseURL: `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`,
  apiKey: process.env.CLOUDFLARE_AI_API_TOKEN,
});

export default defineAgent({
  model: cloudflare.chatModel("@cf/meta/llama-3.3-70b-instruct-fp8-fast"),
  modelContextWindowTokens: 24_000,
  defaultTools: false,
});
