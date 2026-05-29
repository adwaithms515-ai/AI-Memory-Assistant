import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongoose";
import { Document } from "@/models/Document";
import { User } from "@/models/User";
import Tesseract from "tesseract.js";

export async function POST(req: NextRequest) {
  try {
    const { userId: clerkId } = await auth();

    // Temporary bypass for local testing
    let clerkIdToUse = clerkId;
    if (!clerkId) {
      console.warn("No Clerk ID found. Using anonymous user for testing.");
      clerkIdToUse = "anonymous_local_user";
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const isMockMongo = process.env.MONGODB_URI?.includes("<username>");
    let user = null;

    if (!isMockMongo) {
      await connectToDatabase();
      user = await User.findOne({ clerkId });
      if (!user) {
        user = await User.create({ clerkId, email: "unknown@example.com" });
      }
    } else {
      console.warn("Using mocked MongoDB connection because MONGODB_URI is placeholder.");
      user = { _id: "mock_user_id" };
    }

    const fileUrl = `https://res.cloudinary.com/demo/image/upload/sample_${Date.now()}.${file.name.split('.').pop()}`;

    let document: any = {
      _id: "mock_doc_id_" + Date.now(),
      userId: user._id,
      title: file.name,
      fileUrl: fileUrl,
      fileType: file.type || "application/octet-stream",
      isVectorized: false,
      save: async function() { console.log("Mock saved document:", this.title) }
    };

    if (!isMockMongo) {
      document = await Document.create({
        userId: user._id,
        title: file.name,
        fileUrl: fileUrl,
        fileType: file.type || "application/octet-stream",
        isVectorized: false,
      });
    }

    // Process the file using Tesseract.js if it's an image
    try {
      if (file.type.startsWith("image/")) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        const { data: { text } } = await Tesseract.recognize(
          buffer,
          'eng',
          { logger: m => console.log(m) }
        );
        document.extractedText = text;
      } else {
        document.extractedText = "This is a mocked extracted text for a PDF or Document since Tesseract only natively handles images out of the box in Node.js. " + file.name;
      }
      
      await document.save();

      // Chunk and Embed
      if (document.extractedText) {
        // Dynamic import to avoid SSR issues if necessary, but server action is fine
        const { RecursiveCharacterTextSplitter } = await import("@langchain/textsplitters");
        const { getNvidiaEmbeddings } = await import("@/lib/nvidia");
        const { getPineconeIndex } = await import("@/lib/pinecone");

        const splitter = new RecursiveCharacterTextSplitter({
          chunkSize: 1000,
          chunkOverlap: 200,
        });

        const chunks = await splitter.splitText(document.extractedText);
        const embeddings = getNvidiaEmbeddings();
        const isMockPinecone = process.env.PINECONE_API_KEY === "your_pinecone_api_key" || !process.env.PINECONE_API_KEY;

        if (!isMockPinecone) {
          const index = getPineconeIndex();
          // Batch embed and upsert
          const vectors = await Promise.all(
            chunks.map(async (chunk, i) => {
              const embedding = await embeddings.embedQuery(chunk);
              return {
                id: `${document._id}-chunk-${i}`,
                values: embedding,
                metadata: {
                  documentId: document._id.toString(),
                  text: chunk,
                  userId: user._id.toString()
                }
              };
            })
          );

          // Upsert in batches of 100
          for (let i = 0; i < vectors.length; i += 100) {
            const batch = vectors.slice(i, i + 100);
            await index.upsert(batch);
          }
        } else {
          console.warn("Skipping Pinecone upsert because PINECONE_API_KEY is not configured. (Running in Mock mode)");
        }

        document.isVectorized = true;
        await document.save();
      }
    } catch (err) {
      console.error("Failed to trigger AI processing or Embedding:", err);
    }

    return NextResponse.json({ success: true, document }, { status: 201 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
