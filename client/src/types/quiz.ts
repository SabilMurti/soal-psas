export type GradeId = '12' | '11';

export type QuestionType = 'pg' | 'pgk' | 'kategori';

export type SubsetFilter = 'all' | QuestionType;

export type SessionMode = 'practice' | 'exam' | 'study';

export type QuestionOption = {
  key: string;
  text: string;
  html?: string;
};

export type MatrixRow = {
  id: string;
  text: string;
  html?: string;
  answer: string;
};

export type QuestionImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type MathSolution = {
  summary: string;
  concept?: string;
  known?: string[];
  formulaTitle?: string;
  formula?: string;
  legend?: string[];
  steps?: string[];
  tableHtml?: string;
  diagramSvg?: string;
  note?: string;
};

export type Question = {
  id: string;
  number: number;
  type: QuestionType;
  genre?: string;
  topic?: string;
  passage?: string;
  prompt: string;
  promptHtml?: string;
  image?: QuestionImage;
  options?: QuestionOption[];
  columns?: string[];
  rows?: MatrixRow[];
  answer?: string | string[];
  explanation?: string;
  solution?: MathSolution;
};

export type Dataset = {
  id: string;
  grade?: GradeId;
  title: string;
  subtitle: string;
  sourceLabel: string;
  keyNote: string;
  defaultMinutes: number;
  instructions: string[];
  questions: Question[];
};

export type DatasetMap = Record<string, Dataset>;

export type QuestionAnswer = string | string[] | Record<string, string> | undefined;

export type EvaluationStatus = 'correct' | 'partial' | 'wrong' | 'unanswered';

export type QuestionEvaluation = {
  status: EvaluationStatus;
  score: number;
  maxScore: number;
};

export type QuizSession = {
  grade: GradeId;
  datasetId: string;
  datasetTitle: string;
  mode: SessionMode;
  isStudyMode?: boolean;
  questions: Question[];
  currentIndex: number;
  answers: Record<string, QuestionAnswer>;
  checked: Record<string, boolean>;
  flagged: Record<string, boolean>;
  submitted: boolean;
  startedAt: number;
  elapsedSeconds: number;
  durationSeconds: number;
  remainingSeconds: number;
};

export type HistoryEntry = {
  datasetId: string;
  score: number;
  totalQuestions: number;
  modeLabel: string;
  dateLabel: string;
};
