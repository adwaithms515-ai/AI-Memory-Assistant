"use client";

import { useChat } from "ai/react";
import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, User, BrainCircuit } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="max-w-4xl h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">MindVault AI Chat</h2>
        <p className="text-muted-foreground">Ask questions about your study materials.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden border-border bg-card">
        <CardHeader className="border-b border-border bg-secondary/30 pb-4">
          <CardTitle className="text-lg flex items-center gap-2 text-indigo-400">
            <BrainCircuit className="w-5 h-5" />
            Study Assistant
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
              <BrainCircuit className="w-12 h-12 mb-4 text-indigo-500/50" />
              <p>Hi! I am MindVault AI. Ask me anything about your uploaded notes.</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                    <BrainCircuit className="w-5 h-5 text-white" />
                  </div>
                )}
                
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[80%] ${
                    message.role === "user"
                      ? "bg-indigo-600 text-white rounded-tr-sm"
                      : "bg-secondary text-secondary-foreground rounded-tl-sm prose prose-invert max-w-none text-sm"
                  }`}
                >
                  {message.role === "user" ? (
                    <p className="text-sm">{message.content}</p>
                  ) : (
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  )}
                </div>

                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))
          )}
          {isLoading && (
             <div className="flex gap-3 justify-start">
               <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                  <BrainCircuit className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-secondary text-secondary-foreground rounded-tl-sm flex items-center gap-1">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></span>
                </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="p-4 border-t border-border bg-card">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 relative"
          >
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask a question about your notes..."
              className="flex-1 bg-secondary/50 border-border pr-12 focus-visible:ring-indigo-500"
            />
            <Button
              type="submit"
              disabled={isLoading || !input?.trim()}
              size="icon"
              className="absolute right-1 w-8 h-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
