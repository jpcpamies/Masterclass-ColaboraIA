import SessionCard from '../SessionCard';

export default function SessionCardExample() {
  return (
    <div className="p-6 max-w-md">
      <SessionCard
        id="session-1"
        title="Introduction to AI"
        description="Learn the fundamentals of artificial intelligence"
        blockCount={3}
      />
    </div>
  );
}
