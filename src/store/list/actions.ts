import { Todo, TodoList } from "../../types/list";
import { ADD_TODO, CHANGE_TODOS, CHANGE_TODO_USER, REMOVE_TODO, TOGGLE_TODO } from "./actionTypes";

export interface AddTodoAction {
  type: typeof ADD_TODO;
  payload: Omit<Todo, 'id'>; // Передаем todo без id, id будет сгенерирован в reducer
}

export interface RemoveTodoAction {
  type: typeof REMOVE_TODO;
  payload: number;
}

export interface ToggleTodoAction {
  type: typeof TOGGLE_TODO;
  payload: number;
}

export interface ChangeTodosAction {
  type: typeof CHANGE_TODOS;
  payload: TodoList;
}

export interface ChangeTodoUserAction {
  type: typeof CHANGE_TODO_USER;
  payload: {
    idx: number;
    userId: string | number;
  };
}

export type ListAction =
  | AddTodoAction
  | RemoveTodoAction
  | ToggleTodoAction
  | ChangeTodosAction
  | ChangeTodoUserAction;

export const addTodo = (todo: Omit<Todo, 'id'>): AddTodoAction => ({
  type: ADD_TODO,
  payload: todo,
});

export const removeTodo = (index: number): RemoveTodoAction => ({
  type: REMOVE_TODO,
  payload: index,
});

export const toggleTodo = (index: number): ToggleTodoAction => ({
  type: TOGGLE_TODO,
  payload: index,
});

export const changeTodos = (todos: TodoList): ChangeTodosAction => ({
  type: CHANGE_TODOS,
  payload: todos,
});

export const changeTodoUser = (idx: number, userId: number): ChangeTodoUserAction => ({
  type: CHANGE_TODO_USER,
  payload: { idx, userId },
});

