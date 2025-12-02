export interface SalesData {
  name: string;
  email: string;
  manager: string;
  presentDays: number;
  dials: number;
  uniqueAnswered: number;
  talkTime: string; // HH:MM:SS
  counselled: number;
  screening: number;
  offers: number;
  paid: number;
  conversionRate: number; // Offer to Paid %
}

export interface EmployeeCoaching {
  name: string;
  issue: 'Skill Gap' | 'Will Gap' | 'Skill + Will Gap' | 'Attendance';
  team: string;
  note?: string;
}

export interface FunnelMetric {
  stage: string;
  value: number;
  fill: string;
}

export enum AnalysisMode {
  FAST = 'fast',
  DEEP = 'deep'
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  isThinking?: boolean;
}