export interface Section {
  id: string;
  title: string;
  content: string;
}

export interface Block {
  id: string;
  title: string;
  sections: Section[];
}

export interface Session {
  id: string;
  title: string;
  status: "active" | "coming-soon";
  blocks: Block[];
}

// Fixed sections structure - same for all blocks
const createSections = (blockName: string): Section[] => [
  {
    id: "problema",
    title: "EL PROBLEMA",
    content: `[Placeholder: Problem description for ${blockName} will appear here]`
  },
  {
    id: "solucion",
    title: "LA SOLUCIÓN",
    content: `[Placeholder: Solution explanation for ${blockName} will appear here]`
  },
  {
    id: "implementar",
    title: "CÓMO IMPLEMENTARLO",
    content: `[Placeholder: Implementation steps for ${blockName} will appear here]`
  },
  {
    id: "ahora-tu",
    title: "AHORA TÚ",
    content: `[Placeholder: Hands-on exercise for ${blockName} will appear here]`
  },
  {
    id: "plan-b",
    title: "PLAN B",
    content: `[Placeholder: Troubleshooting guide for ${blockName} will appear here]`
  }
];

export const sessions: Session[] = [
  {
    id: "session-1",
    title: "El Setup del Explorador Digital",
    status: "active",
    blocks: [
      {
        id: "block-1",
        title: "El Escriba Personal",
        sections: createSections("El Escriba Personal")
      },
      {
        id: "block-2",
        title: "El Cazador de Pantallas",
        sections: createSections("El Cazador de Pantallas")
      },
      {
        id: "block-3",
        title: "La Biblioteca de Comandos",
        sections: createSections("La Biblioteca de Comandos")
      },
      {
        id: "block-4",
        title: "El Transcriptor Multicanal",
        sections: createSections("El Transcriptor Multicanal")
      }
    ]
  },
  {
    id: "session-2",
    title: "El Colaborador Experto",
    status: "coming-soon",
    blocks: []
  },
  {
    id: "session-3",
    title: "El Creador Visual",
    status: "coming-soon",
    blocks: []
  },
  {
    id: "session-4",
    title: "El Integrador - Tu Primer Proyecto",
    status: "coming-soon",
    blocks: []
  }
];
