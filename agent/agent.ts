import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { defineAgent } from "eve";

const huggingFace = createOpenAICompatible({
  name: "hugging-face-inference",
  baseURL: "https://router.huggingface.co/v1",
  apiKey: process.env.HF_TOKEN,
});

export default defineAgent({
  model: huggingFace.chatModel("deepseek-ai/DeepSeek-V4.1-Flash"),
  modelContextWindowTokens: 1_000_000,
  defaultTools: false,
});
