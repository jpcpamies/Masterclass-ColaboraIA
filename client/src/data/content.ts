export interface Block {
  id: string;
  title: string;
  content: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  blocks: Block[];
}

export const sessions: Session[] = [
  {
    id: "session-1",
    title: "Introduction to AI",
    description: "Learn the fundamentals of artificial intelligence",
    blocks: [
      {
        id: "block-1-1",
        title: "What is AI?",
        content: "Content for What is AI block"
      },
      {
        id: "block-1-2",
        title: "History of AI",
        content: "Content for History of AI block"
      },
      {
        id: "block-1-3",
        title: "AI Applications",
        content: "Content for AI Applications block"
      }
    ]
  },
  {
    id: "session-2",
    title: "Machine Learning Basics",
    description: "Understanding machine learning concepts and techniques",
    blocks: [
      {
        id: "block-2-1",
        title: "Types of ML",
        content: "Content for Types of ML block"
      },
      {
        id: "block-2-2",
        title: "Training Models",
        content: "Content for Training Models block"
      }
    ]
  },
  {
    id: "session-3",
    title: "Neural Networks",
    description: "Deep dive into neural network architectures",
    blocks: [
      {
        id: "block-3-1",
        title: "Perceptrons",
        content: "Content for Perceptrons block"
      },
      {
        id: "block-3-2",
        title: "Deep Learning",
        content: "Content for Deep Learning block"
      },
      {
        id: "block-3-3",
        title: "CNNs and RNNs",
        content: "Content for CNNs and RNNs block"
      }
    ]
  }
];
