import { Brain, LayoutDashboard, Settings, FileText, Calendar, UploadCloud, BrainCircuit, BarChart3 } from "lucide-react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card p-6 flex flex-col hidden md:flex">
        <div className="flex items-center gap-2 mb-10">
          <Brain className="w-8 h-8 text-indigo-500" />
          <span className="text-xl font-bold tracking-tight">MindVault AI</span>
        </div>
        <nav className="flex flex-col gap-2 flex-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-secondary text-secondary-foreground font-medium">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/dashboard/upload" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <UploadCloud className="w-5 h-5" /> Upload Notes
          </Link>
          <Link href="/dashboard/chat" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <BrainCircuit className="w-5 h-5 text-indigo-400" /> AI Chat
          </Link>
          <Link href="/dashboard/notes" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <FileText className="w-5 h-5" /> My Notes
          </Link>
          <Link href="/dashboard/flashcards" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <Brain className="w-5 h-5 text-pink-400" /> Flashcards
          </Link>
          <Link href="/dashboard/planner" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <Calendar className="w-5 h-5" /> Study Planner
          </Link>
          <Link href="/dashboard/analytics" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <BarChart3 className="w-5 h-5 text-orange-400" /> Analytics
          </Link>
        </nav>
        <div className="mt-auto">
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <UserButton afterSignOutUrl="/" />
          </div>
        </header>
        {/* Page Content */}
        <div className="p-6 flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
