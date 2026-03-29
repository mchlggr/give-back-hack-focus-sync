export type View =
  | 'home'
  | 'log'
  | 'roadmap'
  | 'insights'
  | 'schedule'
  | 'team'
  | 'profile';

export interface Reminder {
  id: string;
  title: string;
  time: string;
  type: 'medication' | 'appointment' | 'other';
  icon: string;
  colorClass: string;
}

export interface DailyLog {
  mood: string;
  medication: string;
  appetite: number;
  sleepHours: number;
  sleepQuality: string;
  taskCompletion: number;
  sideEffects: string[];
  socialConnection: number;
}
