// Стор не типизирован, вынес редьюсер в отдельный файл

import { configureStore } from '@reduxjs/toolkit'
import { listReducer } from './list/reducer';

// export default configureStore({
//     reducer: {
//         list: (state = {todos: []}, action) => {
//             switch (action.type) {
//                 case 'ADD_TODO': {
//                     * Состояние мутируется, Redux не сможет корректно отследить изменения *
//                     const newState = state;
//                     newState.todos.push(action.payload);
//                     return newState;
//                 }
//                 case 'REMOVE_TODO': {
//                     return {
//                         ...state,
//                         todos: state.todos.filter((t: any, index: number) => index !== action.payload),
//                     };
//                 }
//                 case 'CHANGE_TODOS': {
//                     * state не деструктурируется, потеряется состояние помимо todos*
//                     return {
//                         todos: action.payload,
//                     };
//                 }
//                 default:
//                     return state;
//             }
//         }
//     }
// })

export const store = configureStore({
    reducer: {
        list: listReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;
