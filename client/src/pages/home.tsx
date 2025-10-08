import { Link } from "wouter";
import { sessions } from "../data/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
              <h1 className="text-xl font-bold" data-testid="text-app-title">Masterclass: Collaborate with Artificial Intelligence</h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sessions.map((session) => (
            <div key={session.id}>
              {session.status === "active" ? (
                <Link href={`/session/${session.id}`}>
                  <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid={`card-session-${session.id}`}>
                    <CardHeader>
                      <CardTitle>{session.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="default">Available</Badge>
                    </CardContent>
                  </Card>
                </Link>
              ) : (
                <Card className="opacity-60 h-full" data-testid={`card-session-${session.id}`}>
                  <CardHeader>
                    <CardTitle>{session.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary">Coming Soon</Badge>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
