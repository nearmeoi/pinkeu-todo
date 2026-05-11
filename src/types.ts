export type Task = {
  id: string;
  title: string;
  project: string;
  tag: string;
  tagColor: string;
  completed: boolean;
  dueDate?: string;
};
