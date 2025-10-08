import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface BlockCardProps {
  sessionId: string;
  blockId: string;
  title: string;
  index: number;
}

export default function BlockCard({ sessionId, blockId, title, index }: BlockCardProps) {
  return (
    <Link href={`/session/${sessionId}/block/${blockId}`}>
      <Card className="hover-elevate active-elevate-2 cursor-pointer">
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold text-primary">{index}</span>
              </div>
              <CardTitle className="text-base">{title}</CardTitle>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
