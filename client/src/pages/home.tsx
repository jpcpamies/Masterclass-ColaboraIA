import { Link } from "wouter";
import { sessions } from "../data/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import logoImg from "@assets/Logo Masterclasss_1761301274573.png";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/95 z-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden flex items-center justify-center">
              <img src={logoImg} alt="Masterclass IA" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold" data-testid="text-app-title">Masterclass IA</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 text-foreground">Programas de IA</h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Masterclass: Collaborate with Artificial Intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {sessions.map((session, index) => (
            <Card key={session.id} className="flex flex-col transition-shadow hover:shadow-lg w-full" data-testid={`card-session-${session.id}`}>
              <CardHeader className="pb-3 sm:pb-4">
                <div className="mb-2 sm:mb-3">
                  <Badge variant={session.status === "active" ? "default" : "secondary"} className="rounded-full">
                    Sesión {index + 1}
                  </Badge>
                </div>
                <CardTitle className="text-base sm:text-lg mb-2">{session.title}</CardTitle>
                <CardDescription className="text-sm">
                  {session.status === "active" 
                    ? session.id === "session-1"
                      ? "Domina las herramientas esenciales de IA para potenciar tu trabajo diario"
                      : session.id === "session-2"
                      ? "Crea colaboradores IA especializados en tu forma de trabajar"
                      : session.id === "session-3"
                      ? "Genera y edita contenido visual profesional sin software especializado"
                      : session.id === "session-4"
                      ? "Construye aplicaciones web funcionales desde la idea hasta el producto final"
                      : "Domina las herramientas de IA para potenciar tu trabajo diario"
                    : "Este programa estará disponible próximamente"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end pt-0">
                {session.status === "active" ? (
                  <Link href={`/session/${session.id}`} className="w-full">
                    <Button className="w-full min-h-11" data-testid={`button-session-${session.id}`}>
                      Ver Programa
                    </Button>
                  </Link>
                ) : (
                  <Button className="w-full min-h-11" variant="secondary" disabled>
                    Próximamente
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
