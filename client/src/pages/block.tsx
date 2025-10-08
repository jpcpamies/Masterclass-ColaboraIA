import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlockNavigation from "@/components/BlockNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GraduationCap, ArrowLeft } from "lucide-react";

export default function BlockPage() {
  const params = useParams();
  const sessionId = params.sessionId;
  const blockId = params.blockId;

  const session = sessions.find((s) => s.id === sessionId);
  const block = session?.blocks.find((b) => b.id === blockId);

  if (!session || !block) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Block not found</h1>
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

  const currentBlockIndex = session.blocks.findIndex((b) => b.id === blockId);
  const previousBlock = currentBlockIndex > 0 ? session.blocks[currentBlockIndex - 1] : undefined;
  const nextBlock = currentBlockIndex < session.blocks.length - 1 ? session.blocks[currentBlockIndex + 1] : undefined;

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
        <div className="mb-6 flex items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: session.title, href: `/session/${sessionId}` },
              { label: block.title }
            ]}
          />
          <Link href={`/session/${sessionId}`}>
            <Button variant="outline" size="sm" className="gap-2" data-testid="button-back-session">
              <ArrowLeft className="w-4 h-4" />
              Back to Session
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Card className="p-4 sticky top-24">
              <h3 className="font-semibold mb-4 text-sm text-muted-foreground uppercase tracking-wide">
                {session.title}
              </h3>
              <nav className="space-y-1">
                {session.blocks.map((b, index) => (
                  <Link key={b.id} href={`/session/${sessionId}/block/${b.id}`}>
                    <div
                      className={`p-2 rounded-md text-sm hover-elevate active-elevate-2 cursor-pointer flex items-center gap-2 ${
                        b.id === blockId ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'
                      }`}
                      data-testid={`link-block-${b.id}`}
                    >
                      <span className="w-6 h-6 rounded flex items-center justify-center bg-background text-xs font-semibold flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="line-clamp-1">{b.title}</span>
                    </div>
                  </Link>
                ))}
              </nav>
            </Card>
          </aside>

          <div className="lg:col-span-3">
            <Card className="p-8">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    {currentBlockIndex + 1}
                  </span>
                  <h2 className="text-3xl font-bold" data-testid="text-block-title">{block.title}</h2>
                </div>
              </div>

              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p>{block.content}</p>
              </div>

              <BlockNavigation
                sessionId={sessionId!}
                previousBlock={previousBlock}
                nextBlock={nextBlock}
              />
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
