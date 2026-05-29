"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Trash2, ExternalLink } from "lucide-react";

export default function NotesPage() {
  // Mock data for user's notes
  const notes = [
    {
      id: 1,
      title: "Introduction to Neural Networks.pdf",
      date: "Oct 24, 2026",
      size: "2.4 MB",
      status: "Vectorized",
      summary: "This document covers the basics of artificial neural networks, including perceptrons, activation functions, and the backpropagation algorithm.",
    },
    {
      id: 2,
      title: "History Midterm Notes.docx",
      date: "Oct 22, 2026",
      size: "1.1 MB",
      status: "Vectorized",
      summary: "Comprehensive notes covering the French Revolution, the Reign of Terror, and the rise of Napoleon Bonaparte.",
    },
    {
      id: 3,
      title: "Biology Lecture 4 - Cell Division.png",
      date: "Oct 20, 2026",
      size: "4.5 MB",
      status: "OCR Extracted",
      summary: "Scanned handwritten notes explaining the phases of mitosis and meiosis, with diagrams.",
    }
  ];

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My Notes</h2>
          <p className="text-muted-foreground">Manage your uploaded study materials and their AI-generated summaries.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
          <FileText className="w-4 h-4" />
          Upload New Note
        </Button>
      </div>

      <div className="grid gap-6 mt-6">
        {notes.map((note) => (
          <Card key={note.id} className="overflow-hidden border-border hover:border-indigo-500/30 transition-colors">
            <div className="flex flex-col md:flex-row">
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10">
                      <FileText className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{note.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <span>{note.date}</span>
                        <span>•</span>
                        <span>{note.size}</span>
                        <span>•</span>
                        <span className="text-indigo-400 font-medium">{note.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 p-4 rounded-lg bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold mb-2 text-indigo-300">AI Summary</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {note.summary}
                  </p>
                </div>
              </div>
              
              <div className="bg-secondary/30 p-6 md:w-48 flex flex-row md:flex-col items-center justify-center gap-3 border-t md:border-t-0 md:border-l border-border">
                <Button variant="outline" className="w-full gap-2 justify-start">
                  <ExternalLink className="w-4 h-4" />
                  Open Chat
                </Button>
                <Button variant="outline" className="w-full gap-2 justify-start">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button variant="ghost" className="w-full gap-2 justify-start text-red-400 hover:text-red-300 hover:bg-red-950/30">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
