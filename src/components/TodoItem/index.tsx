import { FC } from "react";
import { Form } from "react-bootstrap";

import UserSelect from "../UserSelect";

import styles from './TodoItem.module.css';

import type { UserListItem } from "../../utils/users";
import type { Todo } from "../../types/list";

type TProps = {
    todo: Todo,
    users: UserListItem[],
    onToggleTodo: (id: number) => void,
    onChangeUser: (todoId: number, userId: number) => void
}

export const TodoItem: FC<TProps> = ({
    todo,
    users,
    onToggleTodo,
    onChangeUser
}) => {
    return (
        <div
            className={styles.todo}
        >
            {todo.title}
            <UserSelect 
                users={users} 
                selectedUserId={todo.user} 
                onChangeUser={(userId) => {
                    onChangeUser(todo.id, userId);
                }}
            />
            <Form.Check
                style={{ marginTop: -8, marginLeft: 5 }}
                type="checkbox" 
                checked={todo.isDone}
                // Вынес в Redux
                // onChange={(e) => {
                //     const changedTodos = this.props.todos.map((t, index) => {
                //         const res = { ...t }
                //         if (index == idx) {
                //             res.isDone = !t.isDone;
                //         }
                //         return res;

                //     })
                //     this.props.changeTodo(changedTodos)
                // }}
                // Сделал оттельный action для toggle
                onChange={() => {
                    onToggleTodo(todo.id);
                }}
            />
        </div>
    );
};