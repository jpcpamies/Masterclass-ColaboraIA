import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import { Card } from "@/components/ui/card";
import ThemeToggle from "@/components/ThemeToggle";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

export default function BlockPage() {
  const params = useParams();
  const sessionId = params.sessionId;
  const blockId = params.blockId;
  const [activeSection, setActiveSection] = useState<string>("problema");

  const session = sessions.find((s) => s.id === sessionId);
  const block = session?.blocks.find((b) => b.id === blockId);

  useEffect(() => {
    const handleScroll = () => {
      const sections = block?.sections || [];
      for (const section of sections) {
        const element = document.getElementById(`section-${section.id}`);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [block]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!session || !block) {
    return <div>Bloque no encontrado</div>;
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
          <Link href={`/session/${sessionId}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="w-4 h-4" />
            Volver al Programa
          </Link>
          <nav className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="breadcrumbs">
            <Link href="/" className="hover:text-foreground">
              Programas
            </Link>
            <span>›</span>
            <Link href={`/session/${sessionId}`} className="hover:text-foreground">
              {session.title}
            </Link>
            <span>›</span>
            <span className="text-foreground font-medium">{block.title}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="font-semibold mb-4 text-sm text-muted-foreground uppercase tracking-wide">
                Contenido
              </h3>
              <nav className="space-y-2">
                {block.sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left p-3 rounded-lg text-sm transition-all cursor-pointer flex items-center gap-3 ${
                      activeSection === section.id 
                        ? 'bg-accent/50 text-accent-foreground font-medium border-l-4 border-primary' 
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                    data-testid={`link-section-${section.id}`}
                  >
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
                      activeSection === section.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="line-clamp-2">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Card className="p-8 lg:p-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-foreground" data-testid="text-block-title">{block.title}</h2>
              
              <div className="space-y-16">
                {block.sections.map((section) => (
                  <section 
                    key={section.id} 
                    id={`section-${section.id}`}
                    className="scroll-mt-24"
                  >
                    <h3 className="text-2xl font-semibold mb-4 text-primary" data-testid={`heading-${section.id}`}>
                      {section.title}
                    </h3>
                    <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed">
                      <p className="text-muted-foreground">{section.content}</p>
                    </div>
                  </section>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
