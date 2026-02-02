export interface ScenarioStep {
  id: number;
  text: string;
  options: {
    label: string;
    nextStepId?: number; // If null, scenario ends (success)
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface RepairJob {
  id: string;
  title: string;
  customerName: string;
  difficulty: 'Apprentice' | 'Journeyman' | 'Master';
  description: string;
  guitarType: 'Acoustic' | 'Electric' | 'Bass';
  completed: boolean;
  steps: ScenarioStep[];
}

export interface ReferenceItem {
  category: string;
  title: string;
  content: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of options
}
