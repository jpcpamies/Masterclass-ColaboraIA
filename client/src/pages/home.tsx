import { sessions } from "../data/content";
import SessionCard from "@/components/SessionCard";
import ThemeToggle from "@/components/ThemeToggle";
import { GraduationCap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold" data-testid="text-app-title">Support Academy</h1>
              <p className="text-sm text-muted-foreground">AI Masterclass</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome to the AI Masterclass</h2>
          <p className="text-muted-foreground">
            Explore our comprehensive sessions and master artificial intelligence concepts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              id={session.id}
              title={session.title}
              description={session.description}
              blockCount={session.blocks.length}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
