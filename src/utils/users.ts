import type { User, Users } from "../types/user";

export type UserListItem = Pick<User, 'id' | 'name'>;

export const getUsersList = (): Promise<UserListItem[]> => 
    fetch('https://jsonplaceholder.typicode.com/users/')
        .then((response) => response.json())
        .then((users: Users) => users.map(({id, name}) => ({
            id,
            name
        })));