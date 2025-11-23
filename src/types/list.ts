// export interface Todo {
//     text: string;
//     completed: boolean;
// }

export type Todo = {
    id: number,
    title: string,
    user?: number,
    isDone: boolean,
}

export type TodoList = Todo[];