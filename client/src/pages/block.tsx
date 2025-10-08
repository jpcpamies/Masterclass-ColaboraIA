import { Link, useParams } from "wouter";
import { sessions } from "../data/content";

export default function BlockPage() {
  const params = useParams();
  const sessionId = params.sessionId;
  const blockId = params.blockId;

  const session = sessions.find((s) => s.id === sessionId);
  const block = session?.blocks.find((b) => b.id === blockId);

  if (!session || !block) {
    return <div>Block not found</div>;
  }

  const currentBlockIndex = session.blocks.findIndex((b) => b.id === blockId);
  const previousBlock = currentBlockIndex > 0 ? session.blocks[currentBlockIndex - 1] : null;
  const nextBlock = currentBlockIndex < session.blocks.length - 1 ? session.blocks[currentBlockIndex + 1] : null;

  return (
    <div>
      <div>
        <Link href="/">Home</Link>
        {" → "}
        <Link href={`/session/${sessionId}`}>{session.title}</Link>
        {" → "}
        <span>{block.title}</span>
      </div>

      <div>
        <aside>
          <h3>Sidebar - {session.title}</h3>
          <ul>
            {session.blocks.map((b) => (
              <li key={b.id}>
                <Link href={`/session/${sessionId}/block/${b.id}`} style={{ fontWeight: b.id === blockId ? 'bold' : 'normal' }}>
                  {b.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <main>
          <h1>Block Page</h1>
          <h2>{block.title}</h2>
          <p>{block.content}</p>

          <div>
            {previousBlock && (
              <Link href={`/session/${sessionId}/block/${previousBlock.id}`}>
                ← Previous: {previousBlock.title}
              </Link>
            )}
            {" "}
            {nextBlock && (
              <Link href={`/session/${sessionId}/block/${nextBlock.id}`}>
                Next: {nextBlock.title} →
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
