export interface DayEvent {
  id: string;
  title: string;
  targetDate: string; // ISO 8601 string (YYYY-MM-DD)
  isLunar: boolean;
  backgroundImage?: string;
  textColor?: string;
  createdAt: number;
}
