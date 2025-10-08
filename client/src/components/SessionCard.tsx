import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";

interface SessionCardProps {
  id: string;
  title: string;
  description: string;
  blockCount: number;
}

export default function SessionCard({ id, title, description, blockCount }: SessionCardProps) {
  return (
    <Link href={`/session/${id}`}>
      <Card className="hover-elevate active-elevate-2 cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="text-xl">{title}</CardTitle>
              <CardDescription className="mt-2">{description}</CardDescription>
            </div>
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Badge variant="secondary" className="gap-1">
            {blockCount} {blockCount === 1 ? 'Block' : 'Blocks'}
          </Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
