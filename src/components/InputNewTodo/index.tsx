import React from 'react';
import styles from './InputNewTodo.module.css'
import { Todo } from '../../types/list';

type InputNewTodoProps = {
    todoTitle: string,
    onChange: (todoTitle: string) => void,
    onSubmit: (todo: Omit<Todo, 'id'>) => void,

}

export class InputNewTodo extends React.Component<InputNewTodoProps> {
    // Компонент контролируемый через props, ему не требуеттся внутренне состояние и его контроль 
    // componentDidUpdate(prevProps: Readonly<InputNewTodoProps>, prevState: Readonly<InputNewTodoState>, snapshot?: any) {
    //     if (this.props.todoTitle !== prevProps.todoTitle) {
    //         this.setState({value: this.props.todoTitle})
    //     }
    // }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.props.onChange(e.target.value);
    }

    handleKeyDown = (event: React.KeyboardEvent) => {
        // keyCode - deprecated, использовал event.key
        // if (event.keyCode !== 13) {
        //     return;
        // }
        if (event.key !== 'Enter') {
            return;
        }

        event.preventDefault();
        
        // Использован title из prop и const вместо устаревшего var
        // var val = this.state.value.trim();

        const trimmedValue = this.props.todoTitle.trim();

        if (trimmedValue) {
            this.props.onSubmit({
                // Передавалось необработаное значение
                title: trimmedValue,
                isDone: false,
            });
            this.props.onChange('');
        }
    }

    render() {
        return (
            <input
                className={styles['new-todo']}
                type="text"
                value={this.props.todoTitle}
                onChange={this.handleChange}
                onKeyDown={this.handleKeyDown}
                placeholder="What needs to be done?"
            />
        );
    }
}