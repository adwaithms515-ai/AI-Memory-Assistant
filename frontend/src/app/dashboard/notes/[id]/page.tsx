"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Sparkles, Loader2, MessageSquare } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function NoteDetailPage() {
  const params = useParams();
  const documentId = params.id as string;

  const [document, setDocument] = useState<any>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  useEffect(() => {
    // In a real app, you would fetch the document from your Next.js API here
    // fetch(`/api/documents/${documentId}`)
    
    // Mocking document data for preview purposes
    setDocument({
      id: documentId,
      title: "Introduction to Artificial Intelligence.pdf",
      fileType: "application/pdf",
      extractedText: "Artificial intelligence is intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals including humans. AI research has been defined as the field of study of intelligent agents, which refers to any system that perceives its environment and takes actions that maximize its chance of achieving its goals.",
      summary: null,
      isVectorized: false
    });
  }, [documentId]);

  const generateSummary = async (length: string) => {
    setIsSummarizing(true);
    try {
      // For testing, since we don't have real DB/Keys setup, we mock the delay
      // const response = await fetch('/api/summarize', { ... });
      
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setDocument((prev: any) => ({
        ...prev,
        summary: `**AI Generated Summary (${length})**:\n\nArtificial Intelligence (AI) refers to machines demonstrating intelligence by perceiving their environment and taking actions to achieve specific goals, contrasting with natural intelligence found in humans and animals.`
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setIsSummarizing(false);
    }
  };

  if (!document) return <div>Loading...</div>;

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-500" />
            {document.title}
          </h2>
          <p className="text-muted-foreground mt-1">Manage, summarize, and chat with your document.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
          <MessageSquare className="w-4 h-4" />
          Chat with Notes
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Actions / Info Sidebar */}
        <div className="space-y-6 md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI Summarization</CardTitle>
              <CardDescription>Generate smart summaries using NVIDIA Llama 3.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2 border-indigo-500/20 hover:bg-indigo-500/10"
                onClick={() => generateSummary('short')}
                disabled={isSummarizing}
              >
                {isSummarizing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-indigo-400" />}
                Short Summary
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2 border-indigo-500/20 hover:bg-indigo-500/10"
                onClick={() => generateSummary('detailed')}
                disabled={isSummarizing}
              >
                {isSummarizing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-indigo-400" />}
                Detailed Notes
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="md:col-span-2 space-y-6">
          {document.summary && (
            <Card className="border-indigo-500/50 bg-indigo-500/5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-indigo-300">
                  <Sparkles className="w-5 h-5" /> AI Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-invert max-w-none text-sm text-gray-300">
                <ReactMarkdown>{document.summary}</ReactMarkdown>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Extracted Text</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border h-64 overflow-y-auto text-sm text-muted-foreground whitespace-pre-wrap">
                {document.extractedText || "No text extracted yet. Check back after OCR completes."}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
