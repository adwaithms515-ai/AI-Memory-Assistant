import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Flame, TrendingUp, BrainCircuit } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Study Analytics</h2>
        <p className="text-muted-foreground">Detailed insights into your learning progress.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-400">14 Days</div>
            <p className="text-xs text-muted-foreground">You are on fire!</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Interactions</CardTitle>
            <BrainCircuit className="h-4 w-4 text-indigo-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">Questions answered by MindVault</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mastery Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">+5% this week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Recall Rate</CardTitle>
            <Activity className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Based on flashcard results</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Learning Trajectory</CardTitle>
            <CardDescription>
              Your study hours mapped over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
             <div className="h-64 flex items-end justify-between px-6 pb-2 pt-6 border-l border-b border-border ml-4 relative">
               {/* Mock Bar Chart */}
               {[40, 60, 30, 80, 50, 90, 70].map((height, i) => (
                 <div key={i} className="w-12 bg-indigo-500/50 hover:bg-indigo-500 transition-colors rounded-t-md relative group" style={{ height: `${height}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {height / 10}h
                    </div>
                 </div>
               ))}
               <div className="absolute -bottom-6 left-0 w-full flex justify-between text-xs text-muted-foreground px-6">
                 <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
               </div>
             </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Weak Topics Analysis</CardTitle>
            <CardDescription>
              Areas where AI suggests more revision.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
               {/* Mock Weak Topics */}
               <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="font-medium text-red-400">Backpropagation</span>
                   <span className="text-muted-foreground">45% Mastery</span>
                 </div>
                 <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                   <div className="h-full bg-red-500 w-[45%]"></div>
                 </div>
               </div>
               
               <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="font-medium text-yellow-400">Transformer Architecture</span>
                   <span className="text-muted-foreground">62% Mastery</span>
                 </div>
                 <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                   <div className="h-full bg-yellow-500 w-[62%]"></div>
                 </div>
               </div>
               
               <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="font-medium text-indigo-400">Vector Embeddings</span>
                   <span className="text-muted-foreground">78% Mastery</span>
                 </div>
                 <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                   <div className="h-full bg-indigo-500 w-[78%]"></div>
                 </div>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
