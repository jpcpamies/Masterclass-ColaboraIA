import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { GraduationCap, ArrowLeft, Play, Clock } from "lucide-react";

export default function SessionPage() {
  const params = useParams();
  const sessionId = params.id;
  
  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Sesión no encontrada</h1>
          <Link href="/">
            <Button variant="outline" className="gap-2 mt-4">
              <ArrowLeft className="w-4 h-4" />
              Volver a Programas
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/95 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
          <div className="flex items-center gap-3">
            <Link href="/">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center cursor-pointer hover-elevate active-elevate-2">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
            </Link>
            <div>
              <h1 className="text-lg font-bold">AI Academia</h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-7xl">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="w-4 h-4" />
            Volver a Programas
          </Link>
        </div>

        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-3 text-foreground" data-testid="text-session-title">{session.title}</h2>
          <p className="text-lg text-muted-foreground">
            {session.status === "active" 
              ? "Aprende a dominar las herramientas esenciales de IA"
              : "Este programa estará disponible próximamente"}
          </p>
        </div>

        {session.status === "coming-soon" ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">Próximamente</p>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-semibold mb-6">Contenido del Programa</h3>
            <div className="space-y-4">
              {session.blocks.map((block, index) => (
                <Card key={block.id} className="transition-shadow hover:shadow-md" data-testid={`card-block-${block.id}`}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-primary-foreground">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{block.title}</CardTitle>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            30 min
                          </span>
                        </CardDescription>
                      </div>
                      <Link href={`/session/${sessionId}/block/${block.id}`}>
                        <Button className="gap-2" data-testid={`button-block-${block.id}`}>
                          <Play className="w-4 h-4" />
                          Iniciar Módulo
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
