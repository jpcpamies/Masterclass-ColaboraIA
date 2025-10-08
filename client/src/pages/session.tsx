import { Link, useParams } from "wouter";
import { sessions } from "../data/content";

export default function SessionPage() {
  const params = useParams();
  const sessionId = params.id;
  
  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return <div>Session not found</div>;
  }

  return (
    <div>
      <div>
        <Link href="/">← Back to Home</Link>
      </div>

      <h1>Session Page</h1>
      <h2>{session.title}</h2>
      <p>{session.description}</p>

      <div>
        <h3>Blocks</h3>
        <ul>
          {session.blocks.map((block) => (
            <li key={block.id}>
              <Link href={`/session/${sessionId}/block/${block.id}`}>
                {block.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
