import React from 'react';
import styles from './UserSelect.module.css';

import type { UserListItem } from '../../utils/users';

type UserSelectProps = {
    users: UserListItem[],
    selectedUserId?: number,
    onChangeUser: (userId: number) => void
}

function UserSelect(props: UserSelectProps) {
    // Одни и те же пользователи заправшиваются для каждого нового селекта, вынес их запрос выше
    // React.useEffect(
    //     () => {
    //         console.log('userSelect');
    //         fetch('https://jsonplaceholder.typicode.com/users/').then(
    //             (users) => users.json(),
    //         ).then(users => setOptions(users))
    //     },
    //     [],
    // )
    // const [options, setOptions] = React.useState([]);
    
    // Вынес логику изменения пользователя в Redux на уровень контроллера
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        props.onChangeUser(Number(e.target.value));
    }

    return (
        <select name="user" value={props.selectedUserId} defaultValue={1} className={styles.user} onChange={handleChange}>
            // Не передавался key
            {props.users.map((user) => (
                <option
                    key={user.id}
                    value={user.id}
                >
                    {user.name}
                </option>
            ))}
        </select>
    );
}

export default UserSelect;
