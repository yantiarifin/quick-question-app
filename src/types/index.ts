export type QuestionType = 'multiple-choice' | 'open-commentary';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  credits: number;
}

export interface Question {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: QuestionType;
  question: string;
  image?: string;
  prototypeLink?: string;
  options?: string[];
  optionImages?: string[]; // Image URL for each option
  answers: Answer[];
  createdAt: Date;
  isFavorited?: boolean;
  reportedBy?: string[]; // Array of user IDs who reported this question
}

export interface Answer {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  questionId: string;
  answer: string;
  selectedOption?: number; // For single selection (image-based) and backward compatibility
  selectedOptions?: number[]; // For multiple selection (text-based checkboxes)
  createdAt: Date;
}

export interface InsightData {
  category: string;
  value: number;
  label: string;
}
