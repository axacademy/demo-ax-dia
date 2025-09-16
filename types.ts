export interface Question {
  id: string;
  text: string;
}

export interface SubCategory {
  id: string;
  title: string;
  questions: Question[];
}

export interface Category {
  id: string;
  title: string;
  subCategories: SubCategory[];
}

export type SurveyData = Category[];

export interface Answers {
  [questionId: string]: number;
}

export interface Score {
  name: string;
  score: number;
}

export interface AnalysisItem {
  title:string;
  analysis: string;
}

export interface CategorizedRecommendation {
  category: string;
  recommendations: string;
}

export interface AnalysisResult {
  overallScore: number;
  overallAnalysis: string;
  strengths: AnalysisItem[];
  weaknesses: AnalysisItem[];
  recommendations: CategorizedRecommendation[];
  categoryScores: Score[];
  subCategoryScores: Score[];
}

export type View = 'welcome' | 'survey' | 'results';

export interface AppContextType {
  view: View;
  startSurvey: () => void;
  showResults: () => void;
  goToWelcome: () => void;
}