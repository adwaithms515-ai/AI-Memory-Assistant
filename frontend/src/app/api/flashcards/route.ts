import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongoose";
import { Document } from "@/models/Document";
import { Flashcard } from "@/models/Flashcard";
import { getNvidiaChatModel } from "@/lib/nvidia";
import { PromptTemplate } from "@langchain/core/prompts";
import { apiRateLimiter } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const { userId: clerkId } = await auth();

    // Temporary bypass for local testing
    let clerkIdToUse = clerkId;
    if (!clerkId) {
      console.warn("No Clerk ID found. Using anonymous user for testing.");
      clerkIdToUse = "anonymous_local_user";
    }

    const rateLimitResult = apiRateLimiter.check(clerkIdToUse);
    if (!rateLimitResult.success) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const { documentId, count = 5 } = await req.json();

    if (!documentId) {
      return NextResponse.json({ error: "Missing documentId" }, { status: 400 });
    }

    await connectToDatabase();
    const document = await Document.findById(documentId);

    if (!document || !document.extractedText) {
      return NextResponse.json({ error: "Document text not available." }, { status: 404 });
    }

    const chatModel = getNvidiaChatModel("meta/llama3-70b-instruct");
    const promptTemplate = PromptTemplate.fromTemplate(
      `Generate {count} educational flashcards based on the following text. 
      Format the output EXACTLY as a JSON array of objects, where each object has a "front" (the question/concept) and a "back" (the answer/definition). 
      DO NOT include any markdown formatting like \`\`\`json. Just output the raw JSON array.
      
      TEXT:
      {text}`
    );

    const chain = promptTemplate.pipe(chatModel);
    const response = await chain.invoke({
      count: count.toString(),
      text: document.extractedText.substring(0, 4000),
    });

    let flashcardsData;
    try {
      const responseText = response.content.toString().trim();
      // Remove any potential markdown blocks if the LLM ignores instructions
      const cleanJsonStr = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      flashcardsData = JSON.parse(cleanJsonStr);
    } catch (e) {
      console.error("Failed to parse flashcards JSON:", e);
      return NextResponse.json({ error: "AI produced invalid format" }, { status: 500 });
    }

    // Save generated flashcards to MongoDB
    const savedCards = await Promise.all(
      flashcardsData.map(async (card: any) => {
        return await Flashcard.create({
          userId: document.userId, // Requires fetching User id based on clerkId ideally, but mocking connection here
          documentId: document._id,
          front: card.front,
          back: card.back,
        });
      })
    );

    return NextResponse.json({ success: true, flashcards: savedCards });
  } catch (error) {
    console.error("Flashcard generation error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
export async function GET(req: NextRequest) {
  try {
    const { userId: clerkId } = await auth();

    // Temporary bypass for local testing
    let clerkIdToUse = clerkId;
    if (!clerkId) {
      console.warn("No Clerk ID found. Using anonymous user for testing.");
      clerkIdToUse = "anonymous_local_user";
    }

    await connectToDatabase();
    
    // In a full implementation, you would lookup the internal User ID first:
    // const user = await User.findOne({ clerkId });
    // const flashcards = await Flashcard.find({ userId: user._id });

    // Since we mocked userId in creation, we'll just return all for demo
    const flashcards = await Flashcard.find().sort({ createdAt: -1 });

    return NextResponse.json({ flashcards });
  } catch (error) {
    console.error("Fetch flashcards error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
