import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import MarkdownContent from "@/components/MarkdownContent";
import { GraduationCap, ArrowLeft, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function BlockPage() {
  const params = useParams();
  const sessionId = params.sessionId;
  const blockId = params.blockId;
  const [activeSection, setActiveSection] = useState<string>("problema");
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setSidebarOpen(false);
    }
  };

  if (!session || !block) {
    return <div>Bloque no encontrado</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/95 z-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary flex items-center justify-center cursor-pointer hover-elevate active-elevate-2">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
              </div>
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-bold">AI Academia</h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12">
        <div className="mb-6 sm:mb-8">
          <Link href={`/session/${sessionId}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-3 sm:mb-4">
            <ArrowLeft className="w-4 h-4" />
            Volver al Programa
          </Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" data-testid="breadcrumbs">
            <Link href="/" className="hover:text-foreground">
              Programas
            </Link>
            <span>›</span>
            <Link href={`/session/${sessionId}`} className="hover:text-foreground truncate">
              {session.title}
            </Link>
            <span>›</span>
            <span className="text-foreground font-medium truncate">{block.title}</span>
          </nav>
        </div>

        {/* Mobile Sidebar Toggle Button */}
        <Button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden mb-6 gap-2 min-h-11"
          variant="outline"
          data-testid="button-toggle-sidebar"
        >
          <Menu className="w-4 h-4" />
          Contenido
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-1">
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

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <>
              <div 
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
                data-testid="overlay-sidebar"
              />
              <aside className="fixed top-0 left-0 h-full w-[80vw] max-w-[300px] bg-background z-50 lg:hidden overflow-y-auto shadow-xl">
                <div className="p-4 border-b flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    Contenido
                  </h3>
                  <Button
                    onClick={() => setSidebarOpen(false)}
                    variant="ghost"
                    size="icon"
                    className="w-9 h-9"
                    data-testid="button-close-sidebar"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <nav className="p-4 space-y-2">
                  {block.sections.map((section, index) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left p-3 rounded-lg text-sm transition-all cursor-pointer flex items-center gap-3 min-h-[44px] ${
                        activeSection === section.id 
                          ? 'bg-accent/50 text-accent-foreground font-medium border-l-4 border-primary' 
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                      data-testid={`link-section-mobile-${section.id}`}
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
              </aside>
            </>
          )}

          <div className="lg:col-span-3 w-full">
            <Card className="p-6 sm:p-8 lg:p-12 w-full">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-foreground break-words" data-testid="text-block-title">{block.title}</h2>
              
              <div className="space-y-12 sm:space-y-16">
                {block.sections.map((section) => (
                  <section 
                    key={section.id} 
                    id={`section-${section.id}`}
                    className="scroll-mt-24"
                  >
                    <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-primary break-words" data-testid={`heading-${section.id}`}>
                      {section.title}
                    </h3>
                    <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed">
                      <MarkdownContent content={section.content} />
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
