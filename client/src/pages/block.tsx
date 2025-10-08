import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import { Card } from "@/components/ui/card";
import ThemeToggle from "@/components/ThemeToggle";
import { GraduationCap, ChevronRight, Home } from "lucide-react";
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
    return <div>Block not found</div>;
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
          <Link href={`/session/${sessionId}`} className="hover-elevate active-elevate-2 p-1 rounded-md hover:text-foreground">
            {session.title}
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium">{block.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Card className="p-4 sticky top-24">
              <h3 className="font-semibold mb-4 text-sm text-muted-foreground uppercase tracking-wide">
                Sections
              </h3>
              <nav className="space-y-1">
                {block.sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left p-2 rounded-md text-sm hover-elevate active-elevate-2 cursor-pointer flex items-center gap-2 ${
                      activeSection === section.id ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'
                    }`}
                    data-testid={`link-section-${section.id}`}
                  >
                    <span className="w-6 h-6 rounded flex items-center justify-center bg-background text-xs font-semibold flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="line-clamp-1">{section.title}</span>
                  </button>
                ))}
              </nav>
            </Card>
          </aside>

          <div className="lg:col-span-3">
            <Card className="p-8">
              <h2 className="text-3xl font-bold mb-8" data-testid="text-block-title">{block.title}</h2>
              
              <div className="space-y-12">
                {block.sections.map((section) => (
                  <section 
                    key={section.id} 
                    id={`section-${section.id}`}
                    className="scroll-mt-24"
                  >
                    <h3 className="text-xl font-semibold mb-4 text-primary" data-testid={`heading-${section.id}`}>
                      --- Section: {section.title} ---
                    </h3>
                    <div className="prose prose-slate dark:prose-invert max-w-none">
                      <p>{section.content}</p>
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
