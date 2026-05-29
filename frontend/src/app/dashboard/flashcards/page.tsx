"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, ChevronLeft, ChevronRight, RotateCw, PlusCircle } from "lucide-react";

export default function FlashcardsPage() {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Mock Flashcard Data
  const flashcards = [
    {
      id: 1,
      front: "What is the primary function of an activation function in a neural network?",
      back: "To introduce non-linearity into the output of a neuron, allowing the network to learn complex patterns.",
    },
    {
      id: 2,
      front: "What is Backpropagation?",
      back: "An algorithm used to calculate the gradient of the loss function with respect to the weights in an artificial neural network.",
    },
    {
      id: 3,
      front: "What is RAG (Retrieval-Augmented Generation)?",
      back: "An AI framework that improves LLM responses by retrieving facts from an external knowledge base before generating an answer.",
    }
  ];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCard((prev) => (prev + 1) % flashcards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCard((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Flashcards</h2>
          <p className="text-muted-foreground">Review your AI-generated study cards.</p>
        </div>
        <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
          <PlusCircle className="w-4 h-4" />
          Generate New Cards
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div 
          className="relative w-full max-w-2xl aspect-[3/2] perspective-[1000px] cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            className="w-full h-full relative preserve-3d"
            initial={false}
            animate={{ rotateX: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front of Card */}
            <Card className="absolute w-full h-full backface-hidden bg-card border-2 border-indigo-500/20 hover:border-indigo-500/50 transition-colors shadow-xl">
              <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
                <Brain className="w-8 h-8 text-indigo-400 mb-6 absolute top-6" />
                <h3 className="text-2xl font-medium text-foreground leading-relaxed">
                  {flashcards[currentCard].front}
                </h3>
                <p className="absolute bottom-6 text-sm text-muted-foreground">Click to flip</p>
              </CardContent>
            </Card>

            {/* Back of Card */}
            <Card className="absolute w-full h-full backface-hidden bg-indigo-600/10 border-2 border-indigo-500 shadow-xl" style={{ transform: "rotateX(180deg)" }}>
              <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
                <h3 className="text-xl font-medium text-indigo-100 leading-relaxed">
                  {flashcards[currentCard].back}
                </h3>
                <p className="absolute bottom-6 text-sm text-indigo-300">Click to flip back</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6 mt-10">
          <Button variant="outline" size="icon" onClick={handlePrev} className="rounded-full w-12 h-12">
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <span className="text-sm font-medium text-muted-foreground w-20 text-center">
            {currentCard + 1} / {flashcards.length}
          </span>
          <Button variant="outline" size="icon" onClick={handleNext} className="rounded-full w-12 h-12">
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
