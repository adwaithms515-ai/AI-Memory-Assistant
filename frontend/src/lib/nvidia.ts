import { ChatOpenAI } from "@langchain/openai";
import { OpenAIEmbeddings } from "@langchain/openai";

const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY;

if (!NVIDIA_API_KEY) {
  console.warn("NVIDIA_API_KEY is missing. Using placeholder key.");
}

// NVIDIA AI Endpoints provide an OpenAI-compatible API
// Base URL: https://integrate.api.nvidia.com/v1

export const getNvidiaChatModel = (modelName: string = "meta/llama3-70b-instruct") => {
  return new ChatOpenAI({
    modelName: modelName,
    openAIApiKey: NVIDIA_API_KEY || "placeholder",
    configuration: {
      baseURL: "https://integrate.api.nvidia.com/v1",
    },
    maxTokens: 1024,
    temperature: 0.2,
  });
};

export const getNvidiaEmbeddings = () => {
  // Using NVIDIA's default embedding model (e.g., nvolveqa_40k or NV-Embed-QA)
  return new OpenAIEmbeddings({
    modelName: "nvidia/nv-embed-v1", 
    openAIApiKey: NVIDIA_API_KEY || "placeholder",
    configuration: {
      baseURL: "https://integrate.api.nvidia.com/v1",
    },
  });
};
