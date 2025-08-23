import { createSlice } from "@reduxjs/toolkit";


let initialState = []

const todoSlice = createSlice(
    {
        name: "todo",
        initialState,
        reducers: {
            addTodo: (state, action) => {
                const newTodo = {
                    id: Date.now(),
                    title: action.payload,
                    completed: false
                }
                state.push(newTodo)
            },
            deleteTodo: (state, action) => {
                return state.filter((task) => action.payload != task.id)
            },
            updateTodo: (state, action) => {
                let find = state.find(task => task.id == action.payload.id)

                if (find) {

                    find.completed = action.payload.completed

                }
            }
        }

    }
)


export let { addTodo, deleteTodo, updateTodo } = todoSlice.actions



export let todoReducer = todoSlice.reducer

