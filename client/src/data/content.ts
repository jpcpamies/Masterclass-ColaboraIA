export interface Block {
  id: string;
  title: string;
  content: string;
}

export interface Session {
  id: string;
  title: string;
  status: "active" | "coming-soon";
  blocks: Block[];
}

export const sessions: Session[] = [
  {
    id: "session-1",
    title: "Foundational Tools",
    status: "active",
    blocks: [
      {
        id: "block-1",
        title: "El Escriba",
        content: "Content for El Escriba will appear here"
      },
      {
        id: "block-2",
        title: "El Observador",
        content: "Content for El Observador will appear here"
      },
      {
        id: "block-3",
        title: "La Memoria Extendida",
        content: "Content for La Memoria Extendida will appear here"
      },
      {
        id: "block-4",
        title: "El Intérprete",
        content: "Content for El Intérprete will appear here"
      }
    ]
  },
  {
    id: "session-2",
    title: "Advanced Integration",
    status: "coming-soon",
    blocks: []
  },
  {
    id: "session-3",
    title: "Practical Applications",
    status: "coming-soon",
    blocks: []
  },
  {
    id: "session-4",
    title: "Expert Workflows",
    status: "coming-soon",
    blocks: []
  }
];
