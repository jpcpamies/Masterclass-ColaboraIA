import { Link } from "wouter";
import { sessions } from "../data/content";

export default function HomePage() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Support Academy - AI Masterclass</p>
      
      <div>
        <h2>Sessions</h2>
        <ul>
          {sessions.map((session) => (
            <li key={session.id}>
              <Link href={`/session/${session.id}`}>
                {session.title}
              </Link>
              <p>{session.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
