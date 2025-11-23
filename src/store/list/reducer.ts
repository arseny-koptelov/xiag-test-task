import { AnyAction } from "@reduxjs/toolkit";

import { ADD_TODO, CHANGE_TODOS, CHANGE_TODO_USER, REMOVE_TODO, TOGGLE_TODO } from "./actionTypes";

import type { TodoList } from "../../types/list";

export interface ListState {
    todos: TodoList;
    allTodosIsDone: boolean;
}

const initialState: ListState = { todos: [], allTodosIsDone: false };

const calculateAllTodosIsDone = (todos: TodoList): boolean => {
    return todos.length > 0 && todos.every(todo => todo.isDone);
};

export const listReducer = (state = initialState, action: AnyAction): ListState => {
    switch (action.type) {
      case ADD_TODO: {
        const maxId = state.todos.length > 0 
          ? Math.max(...state.todos.map(t => t.id))
          : 0;

        const newTodo = {
          ...action.payload,
          id: maxId + 1,
        };
        const updatedTodos = [...state.todos, newTodo];
        
        return {
          ...state,
          todos: updatedTodos,
          allTodosIsDone: calculateAllTodosIsDone(updatedTodos),
        };
      }
      case REMOVE_TODO: {
        const updatedTodos = state.todos.filter((t) => t.id !== action.payload);

        return {
          ...state,
          todos: updatedTodos,
          allTodosIsDone: calculateAllTodosIsDone(updatedTodos),
        };
      }
      case TOGGLE_TODO: {
        const updatedTodos = state.todos.map((t) =>
          t.id === action.payload ? { ...t, isDone: !t.isDone } : t
        );

        return {
          ...state,
          todos: updatedTodos,
          allTodosIsDone: calculateAllTodosIsDone(updatedTodos),
        };
      }
      case CHANGE_TODOS: {
        return {
          ...state,
          todos: action.payload,
          allTodosIsDone: calculateAllTodosIsDone(action.payload),
        };
      }
      case CHANGE_TODO_USER: {
        const { idx, userId } = action.payload;

        const updatedTodos = state.todos.map((t) =>
          t.id === idx ? { ...t, user: userId } : t
        );

        return {
          ...state,
          todos: updatedTodos
        };
      }
      default:
        return state;
    }
  };