import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongoose";
import { Document } from "@/models/Document";
import { getNvidiaChatModel } from "@/lib/nvidia";
import { PromptTemplate } from "@langchain/core/prompts";
import { apiRateLimiter } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const { userId: clerkId } = await auth();

    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Rate Limiting to prevent billing spikes
    const rateLimitResult = apiRateLimiter.check(clerkId);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: "Too Many Requests: You have reached the AI usage limit for this minute to prevent billing overages." }, 
        { status: 429 }
      );
    }

    const { documentId, length = "short" } = await req.json();

    if (!documentId) {
      return NextResponse.json({ error: "Missing documentId" }, { status: 400 });
    }

    await connectToDatabase();
    const document = await Document.findById(documentId);

    if (!document || !document.extractedText) {
      return NextResponse.json(
        { error: "Document not found or has no extracted text yet." },
        { status: 404 }
      );
    }

    // Initialize NVIDIA NIM Chat Model (Llama 3 70B)
    const chatModel = getNvidiaChatModel("meta/llama3-70b-instruct");

    let promptStr = "";
    if (length === "short") {
      promptStr = "Write a concise, 3-sentence summary of the following text:\n\n{text}";
    } else if (length === "detailed") {
      promptStr = "Write a detailed summary of the following text, including bullet points for key concepts:\n\n{text}";
    } else {
      promptStr = "Summarize the following text:\n\n{text}";
    }

    const promptTemplate = PromptTemplate.fromTemplate(promptStr);
    
    // Create chain
    const chain = promptTemplate.pipe(chatModel);
    
    // Invoke chain
    const response = await chain.invoke({
      text: document.extractedText.substring(0, 4000), // Limit text to avoid token overflow for now
    });

    const summary = response.content.toString();

    // Save summary back to document
    document.summary = summary;
    await document.save();

    return NextResponse.json({ success: true, summary });
  } catch (error) {
    console.error("Summarization error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
