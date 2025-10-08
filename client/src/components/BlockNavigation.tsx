import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BlockNavigationProps {
  previousBlock?: {
    id: string;
    title: string;
  };
  nextBlock?: {
    id: string;
    title: string;
  };
  sessionId: string;
}

export default function BlockNavigation({ previousBlock, nextBlock, sessionId }: BlockNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4 pt-8 border-t">
      <div className="flex-1">
        {previousBlock && (
          <Link href={`/session/${sessionId}/block/${previousBlock.id}`}>
            <Button variant="outline" className="gap-2" data-testid="button-previous-block">
              <ChevronLeft className="w-4 h-4" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">Previous</div>
                <div className="text-sm font-medium">{previousBlock.title}</div>
              </div>
            </Button>
          </Link>
        )}
      </div>
      <div className="flex-1 flex justify-end">
        {nextBlock && (
          <Link href={`/session/${sessionId}/block/${nextBlock.id}`}>
            <Button variant="default" className="gap-2" data-testid="button-next-block">
              <div className="text-right">
                <div className="text-xs opacity-90">Next</div>
                <div className="text-sm font-medium">{nextBlock.title}</div>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
