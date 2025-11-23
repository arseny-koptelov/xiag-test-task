import React from 'react';
import { connect } from 'react-redux';
import { Form } from 'react-bootstrap';

import type { Dispatch } from '@reduxjs/toolkit';

import { TodoItem } from '../TodoItem';
import { InputNewTodo } from '../InputNewTodo';

import { addTodo, changeTodoUser, toggleTodo } from '../../store/list/actions';

import { getUsersList } from '../../utils/users';

import type { RootState } from '../../store';
import type { Todo, TodoList } from '../../types/list';
import type { UserListItem } from '../../utils/users';

// Типизировал todo на уровне стора, чтобы их тип был везде одинаковым
// type Todo = {
//     title: string,
//     user?: number,
//     isDone: boolean,
// }

type MainAppStateProps = {
    todos: TodoList,
    allTodosIsDone: boolean;
};

type MainAppDispatchProps = {
    addTodo: (t: Omit<Todo, 'id'>) => void,
    toggleTodo: (index: number) => void,
    changeTodoUser: (todoId: number, userId: number) => void
};

type MainAppProps = MainAppStateProps & MainAppDispatchProps;

type MainAppOwnState = {
    todoTitle: string,
    users: UserListItem[],
    isLoading: boolean
};

class Index extends React.Component<MainAppProps, MainAppOwnState> {
    constructor(props: MainAppProps) {
        super(props);
        this.state = { todoTitle: '', users: [], isLoading: true }
    }

    componentDidMount() {
        // Вынес получение списка полбзоваталей с маппингом только нужных для отображения полей
        getUsersList().then((users) => {
            this.setState({users, isLoading: false});
        });
    }

    handleTodoTitleChange = (todoTitle: string) => {
        this.setState({ todoTitle })
    }

    handleSubmitTodo = (todo: Omit<Todo, 'id'>) => {
        this.props.addTodo(todo)
    }

    handleTodoToggle = (id: number) => {
        this.props.toggleTodo(id)
    }

    handleChangeTodoUser = (todoId: number, userId: number) => {
        this.props.changeTodoUser(todoId, userId);
    }

    render() {
        const { allTodosIsDone } = this.props;
        const { todoTitle, users, isLoading } = this.state;

        // Не стоит хранить состояние в window, тк оно не отслеживаетcя React,
        // возможны баги с актуальностью отображаемых данных. Вынес отслеживание в Redux
        // window.allTodosIsDone = true;

        // this.props.todos.map(t => {
        //     if (!t.isDone) {
        //         window.allTodosIsDone = false
        //     } else {
        //         window.allTodosIsDone = true
        //     }
        // });

        if (isLoading) {
            return (
                <div>Loading...</div>
            );
        }

        return (
            <div>
                {/* Была ошибка использования чекбокса без onChange, добавил проп readOnly */}
                <Form.Check 
                    type="checkbox"
                    label="all todos is done!" 
                    checked={allTodosIsDone}
                    readOnly
                />
                <hr/>
                <InputNewTodo 
                    todoTitle={todoTitle} 
                    onChange={this.handleTodoTitleChange} 
                    onSubmit={this.handleSubmitTodo}
                />
                {this.props.todos.map((t) => (
                    // Вынес todo в отдельный компонент
                    <TodoItem 
                        // Не было key, можem привести к ошибкам при работе со списками
                        key={t.id}
                        todo={t}
                        users={users}
                        onToggleTodo={this.handleTodoToggle}
                        onChangeUser={this.handleChangeTodoUser}
                    />
                ))}
            </div>
        );
    }
}

const mapStateToProps = (state: RootState): MainAppStateProps => ({
    todos: state.list.todos,
    allTodosIsDone: state.list.allTodosIsDone
});

const mapDispatchToProps = (dispatch: Dispatch): MainAppDispatchProps => ({
    addTodo: (todo: Omit<Todo, 'id'>) => {
        dispatch(addTodo(todo)); 
    },
    toggleTodo: (index: number) => dispatch(toggleTodo(index)),
    changeTodoUser: (todoId: number, userId: number) => {
        dispatch(changeTodoUser(todoId, userId))
    }
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(Index);
