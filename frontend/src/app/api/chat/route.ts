import { createOpenAI } from "@ai-sdk/openai";
import { streamText, tool } from "ai";
import { auth } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongoose";
import { Document } from "@/models/Document";
import { apiRateLimiter } from "@/lib/rate-limit";

const nvidia = createOpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: process.env.NVIDIA_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { userId: clerkId } = await auth();

    // Temporary bypass for local testing
    let clerkIdToUse = clerkId;
    if (!clerkId) {
      console.warn("No Clerk ID found. Using anonymous user for testing.");
      clerkIdToUse = "anonymous_local_user";
    }

    // Rate Limiting to prevent billing spikes
    const rateLimitResult = apiRateLimiter.check(clerkIdToUse);
    if (!rateLimitResult.success) {
      return new Response("Too Many Requests: You have reached the AI usage limit for this minute to prevent billing overages.", { status: 429 });
    }

    const { messages, documentId } = await req.json();

    // Context Retrieval Logic using Vector Search (Pinecone)
    await connectToDatabase();
    let documentContext = "";

    if (documentId) {
      const doc = await Document.findById(documentId);
      
      const isMockPinecone = process.env.PINECONE_API_KEY === "your_pinecone_api_key" || !process.env.PINECONE_API_KEY;

      if (doc && doc.isVectorized && !isMockPinecone) {
        const { getNvidiaEmbeddings } = await import("@/lib/nvidia");
        const { getPineconeIndex } = await import("@/lib/pinecone");
        
        // 1. Get the last user message to use as the query
        const lastMessage = messages[messages.length - 1];
        const userQuery = lastMessage.content;

        // 2. Embed the query
        const embeddings = getNvidiaEmbeddings();
        const queryVector = await embeddings.embedQuery(userQuery);

        // 3. Query Pinecone
        const index = getPineconeIndex();
        const searchResults = await index.query({
          vector: queryVector,
          topK: 3, // Get the top 3 most relevant chunks
          includeMetadata: true,
          filter: {
            documentId: { $eq: documentId } // Only search within this document
          }
        });

        // 4. Construct context from the top chunks
        if (searchResults.matches && searchResults.matches.length > 0) {
          const relevantTexts = searchResults.matches
            .map((match: any) => match.metadata.text)
            .join("\n\n---\n\n");

          documentContext = `
          Use the following specific excerpts from the document to answer the user's question. 
          If the answer is not in these excerpts, explicitly state that you don't know based on the provided text.
          
          DOCUMENT TITLE: ${doc.title}
          RELEVANT EXCERPTS:
          ${relevantTexts}
          `;
        } else {
           documentContext = "No relevant context found in the document for this specific question.";
        }
      } else if (doc && doc.extractedText) {
          // Fallback if not vectorized yet (or missing Pinecone keys)
          documentContext = `
          DOCUMENT TITLE: ${doc.title}
          DOCUMENT TEXT:
          ${doc.extractedText.substring(0, 10000)}
          `;
      }
    }

    const systemPrompt = `You are MindVault AI, a highly intelligent and helpful study assistant for students.
    Your goal is to help students understand their study materials, answer questions, and explain complex concepts simply.
    
    ${documentContext}`;

    const result = streamText({
      model: nvidia("meta/llama3-70b-instruct"),
      messages,
      system: systemPrompt,
      maxTokens: 1024,
      temperature: 0.3,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
