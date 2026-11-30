export interface TaskDTO {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}
