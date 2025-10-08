import BlockNavigation from '../BlockNavigation';

export default function BlockNavigationExample() {
  return (
    <div className="p-6">
      <BlockNavigation
        sessionId="session-1"
        previousBlock={{ id: "block-1-1", title: "What is AI?" }}
        nextBlock={{ id: "block-1-3", title: "AI Applications" }}
      />
    </div>
  );
}
