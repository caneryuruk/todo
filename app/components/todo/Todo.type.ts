import { TagProps } from "../tag/Tag.type";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  date: Date;
  content: string;
  tags: TagProps[];
  darkMode: boolean;
}
