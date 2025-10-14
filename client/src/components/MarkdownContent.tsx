import YouTubeEmbed from './YouTubeEmbed';

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  const renderContent = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let currentParagraph: string[] = [];
    let key = 0;

    const flushParagraph = () => {
      if (currentParagraph.length > 0) {
        const paragraphText = currentParagraph.join(' ');
        elements.push(
          <p key={`p-${key++}`}>
            {renderInlineMarkdown(paragraphText)}
          </p>
        );
        currentParagraph = [];
      }
    };

    lines.forEach((line) => {
      const trimmedLine = line.trim();

      // Empty line - flush paragraph
      if (!trimmedLine) {
        flushParagraph();
        return;
      }

      // Video embed [VIDEO:videoId:title]
      if (trimmedLine.startsWith('[VIDEO:')) {
        flushParagraph();
        const videoMatch = trimmedLine.match(/\[VIDEO:(.*?):(.*?)\]/);
        if (videoMatch) {
          const videoId = videoMatch[1];
          const title = videoMatch[2];
          elements.push(
            <YouTubeEmbed key={`v-${key++}`} videoId={videoId} title={title} />
          );
        }
        return;
      }

      // Heading (### )
      if (trimmedLine.startsWith('### ')) {
        flushParagraph();
        const headingText = trimmedLine.substring(4);
        elements.push(
          <h4 key={`h-${key++}`}>
            {headingText}
          </h4>
        );
        return;
      }

      // Regular text - add to current paragraph
      currentParagraph.push(trimmedLine);
    });

    // Flush any remaining paragraph
    flushParagraph();

    return elements;
  };

  const renderInlineMarkdown = (text: string) => {
    const parts: (string | JSX.Element)[] = [];
    let key = 0;
    
    // Split by ** for bold text
    const boldSplit = text.split(/(\*\*.*?\*\*)/g);
    
    boldSplit.forEach((part) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        // Bold text
        const boldText = part.slice(2, -2);
        parts.push(
          <strong key={`b-${key++}`}>
            {boldText}
          </strong>
        );
      } else {
        // Regular text
        parts.push(part);
      }
    });

    return parts;
  };

  return (
    <div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-headings:mt-8 prose-headings:mb-6 prose-p:mb-6 prose-h4:text-xl prose-h4:font-bold first:prose-headings:mt-0">
      {renderContent(content)}
    </div>
  );
}
