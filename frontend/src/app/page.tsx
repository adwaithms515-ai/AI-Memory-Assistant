"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain, Sparkles, BookOpen, Upload, Zap, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Pre-generate random values on mount to prevent re-renders changing them
  const [particles] = useState(() => 
    [...Array(20)].map(() => ({
      width: Math.random() * 10 + 5 + "px",
      height: Math.random() * 10 + 5 + "px",
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      duration: Math.random() * 5 + 5,
    }))
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-background to-background"></div>
      
      {/* Floating Particles Simulation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {mounted && particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-500/30"
            style={{
              width: p.width,
              height: p.height,
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-24 mx-auto max-w-7xl sm:py-32 lg:px-8">
        
        {/* Navigation / Header */}
        <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-indigo-500" />
            <span className="text-xl font-bold tracking-tight text-white">MindVault AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/sign-up">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
              <Sparkles className="w-4 h-4" />
              MindVault AI 1.0 is now live
            </span>
          </motion.div>
          
          <motion.title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="block text-5xl font-extrabold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400 mb-8"
          >
            Your Second Brain for Smarter Studying.
          </motion.title>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg leading-8 text-gray-400 mb-10"
          >
            Upload your lectures, books, and notes. Let MindVault AI summarize, create flashcards, and chat with your materials to help you ace your exams.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/sign-up">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-gray-200 gap-2 font-semibold w-full sm:w-auto">
                Start Studying Free <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-gray-700 text-white hover:bg-gray-800 gap-2 w-full sm:w-auto">
                See how it works
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full"
        >
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800 backdrop-blur-md hover:border-indigo-500/50 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

const features = [
  {
    title: "Smart Uploads",
    description: "Upload PDFs, PPTs, or images. Our advanced OCR instantly extracts and structures the content.",
    icon: Upload,
  },
  {
    title: "AI Summarization",
    description: "Get concise summaries, detailed bullet points, and key concepts in seconds.",
    icon: Zap,
  },
  {
    title: "Chat with Notes",
    description: "Ask questions and get answers directly cited from your uploaded materials.",
    icon: MessageSquare,
  },
];
