import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import BlockCard from "@/components/BlockCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap } from "lucide-react";

export default function SessionPage() {
  const params = useParams();
  const sessionId = params.id;
  
  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Session not found</h1>
          <Link href="/">
            <Button variant="outline" className="gap-2 mt-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center cursor-pointer hover-elevate active-elevate-2">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
            </Link>
            <div>
              <h1 className="text-xl font-bold">Support Academy</h1>
              <p className="text-sm text-muted-foreground">AI Masterclass</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: session.title }]} />
        </div>

        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2" data-testid="text-session-title">{session.title}</h2>
              <p className="text-muted-foreground">{session.description}</p>
            </div>
            <Link href="/">
              <Button variant="outline" className="gap-2" data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold mb-4">Course Blocks</h3>
          {session.blocks.map((block, index) => (
            <BlockCard
              key={block.id}
              sessionId={sessionId!}
              blockId={block.id}
              title={block.title}
              index={index + 1}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
