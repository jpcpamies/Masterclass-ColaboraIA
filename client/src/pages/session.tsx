import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { GraduationCap, ChevronRight, Home } from "lucide-react";

export default function SessionPage() {
  const params = useParams();
  const sessionId = params.id;
  
  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return <div>Session not found</div>;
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
              <h1 className="text-xl font-bold">Masterclass: Collaborate with Artificial Intelligence</h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6" data-testid="breadcrumbs">
          <Link href="/" className="hover-elevate active-elevate-2 p-1 rounded-md flex items-center gap-1">
            <Home className="w-4 h-4" />
            <span>Masterclass</span>
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium">{session.title}</span>
        </nav>

        <h2 className="text-3xl font-bold mb-6" data-testid="text-session-title">{session.title}</h2>

        {session.status === "coming-soon" ? (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">Coming Soon</p>
          </div>
        ) : (
          <div className="space-y-3">
            {session.blocks.map((block, index) => (
              <Link key={block.id} href={`/session/${sessionId}/block/${block.id}`}>
                <Card className="hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-block-${block.id}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-semibold text-primary">{index + 1}</span>
                        </div>
                        <CardTitle className="text-base">{block.title}</CardTitle>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
