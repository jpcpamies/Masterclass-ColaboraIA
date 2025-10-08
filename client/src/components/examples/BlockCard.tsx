import BlockCard from '../BlockCard';

export default function BlockCardExample() {
  return (
    <div className="p-6 max-w-md">
      <BlockCard
        sessionId="session-1"
        blockId="block-1-1"
        title="What is AI?"
        index={1}
      />
    </div>
  );
}
