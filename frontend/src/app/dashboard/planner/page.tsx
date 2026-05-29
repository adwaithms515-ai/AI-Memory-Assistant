"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Clock, CheckCircle2, Circle } from "lucide-react";

export default function PlannerPage() {
  const schedule = [
    { time: "09:00 AM", task: "Review Neural Networks Flashcards", completed: true },
    { time: "11:00 AM", task: "Read Chapter 4: Cell Division", completed: false },
    { time: "02:00 PM", task: "AI Chat: Clarify Backpropagation", completed: false },
    { time: "04:30 PM", task: "Upload Physics Assignment", completed: false },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Study Planner</h2>
          <p className="text-muted-foreground">Your AI-optimized schedule for maximum retention.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
          <CalendarIcon className="w-4 h-4" />
          Generate New Schedule
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-lg font-medium mb-4">Today's Schedule</h3>
          
          {schedule.map((item, idx) => (
            <Card key={idx} className={`border-border ${item.completed ? 'opacity-60 bg-secondary/20' : 'bg-card'}`}>
              <CardContent className="p-4 flex items-center gap-4">
                <button className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  {item.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <Circle className="w-6 h-6" />
                  )}
                </button>
                <div className="flex-1">
                  <p className={`font-medium ${item.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                    {item.task}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-indigo-900/20 border-indigo-500/30">
            <CardHeader>
              <CardTitle className="text-lg text-indigo-300">Spaced Repetition</CardTitle>
              <CardDescription>Items ready for review based on the forgetting curve.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-sm">
                  <span>History Midterm</span>
                  <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-medium">Due Now</span>
                </li>
                <li className="flex justify-between items-center text-sm">
                  <span>Biology Cell Div</span>
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded text-xs font-medium">In 2 hrs</span>
                </li>
              </ul>
              <Button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white">Start Review Session</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
