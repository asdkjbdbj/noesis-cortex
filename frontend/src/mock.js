// Mock data para desenvolvimento frontend

export const mockUser = {
  id: '1',
  name: 'Alex Morgan',
  email: 'alex@cortex.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
};

export const mockMindMaps = [
  {
    id: '1',
    title: 'Estrutura de Dados',
    description: 'Conceitos fundamentais de estruturas de dados',
    nodes: [
      { id: 'n1', label: 'Arrays', x: 250, y: 100, color: '#3b82f6' },
      { id: 'n2', label: 'Linked Lists', x: 100, y: 200, color: '#8b5cf6' },
      { id: 'n3', label: 'Trees', x: 400, y: 200, color: '#06b6d4' },
      { id: 'n4', label: 'Graphs', x: 250, y: 300, color: '#ec4899' }
    ],
    edges: [
      { from: 'n1', to: 'n2' },
      { from: 'n1', to: 'n3' },
      { from: 'n1', to: 'n4' }
    ],
    createdAt: '2025-01-15',
    updatedAt: '2025-01-15'
  },
  {
    id: '2',
    title: 'Revolução Francesa',
    description: 'Principais eventos da Revolução Francesa',
    nodes: [
      { id: 'n1', label: 'Causas', x: 250, y: 50, color: '#3b82f6' },
      { id: 'n2', label: 'Econômicas', x: 100, y: 150, color: '#8b5cf6' },
      { id: 'n3', label: 'Sociais', x: 250, y: 150, color: '#06b6d4' },
      { id: 'n4', label: 'Políticas', x: 400, y: 150, color: '#ec4899' },
      { id: 'n5', label: 'Queda da Bastilha', x: 250, y: 250, color: '#f59e0b' }
    ],
    edges: [
      { from: 'n1', to: 'n2' },
      { from: 'n1', to: 'n3' },
      { from: 'n1', to: 'n4' },
      { from: 'n3', to: 'n5' }
    ],
    createdAt: '2025-01-10',
    updatedAt: '2025-01-12'
  }
];

export const mockSummaries = [
  {
    id: '1',
    title: 'Fotossíntese',
    originalText: 'A fotossíntese é o processo pelo qual as plantas convertem luz solar em energia química...',
    summary: 'Fotossíntese é o processo de conversão de luz solar em energia química pelas plantas. Ocorre nos cloroplastos, usando CO2 e H2O para produzir glicose e O2. Fases: fase clara (luz) e fase escura (Calvin).',
    studyStyle: 'visual',
    tags: ['biologia', 'plantas', 'energia'],
    createdAt: '2025-01-14',
    flashcardsCount: 5
  },
  {
    id: '2',
    title: 'Segunda Guerra Mundial',
    originalText: 'A Segunda Guerra Mundial foi um conflito global que durou de 1939 a 1945...',
    summary: 'Conflito global (1939-1945) entre Aliados e Eixo. Causas: Tratado de Versalhes, expansionismo nazi-fascista. Principais eventos: invasão da Polônia, Pearl Harbor, Dia D, bombas atômicas. Resultado: 70-85 milhões de mortos, criação da ONU.',
    studyStyle: 'textual',
    tags: ['história', 'guerras', 'século XX'],
    createdAt: '2025-01-12',
    flashcardsCount: 8
  },
  {
    id: '3',
    title: 'Funções Matemáticas',
    originalText: 'Uma função é uma relação entre um conjunto de entradas e um conjunto de saídas...',
    summary: 'Função: relação entre entrada (domínio) e saída (contradomínio). Tipos: linear (f(x)=ax+b), quadrática (f(x)=ax²+bx+c), exponencial (f(x)=aˣ). Propriedades: injetora, sobrejetora, bijetora.',
    studyStyle: 'analytical',
    tags: ['matemática', 'funções', 'álgebra'],
    createdAt: '2025-01-10',
    flashcardsCount: 6
  }
];

export const mockStats = {
  totalMindMaps: 12,
  totalSummaries: 24,
  totalFlashcards: 156,
  studyHours: 48,
  completedTasks: 32,
  activeTasks: 8
};