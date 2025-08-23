import React from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

const Todo_app = () => {
    return (
        <div>
            <div>
                <h1 className='text-center bg-gray-200 py-5 text-3xl'>TODO_LIST</h1>
            </div>
            <div>

                <TodoForm />
            </div>
            <div className='px-7'>
                <TodoList />
            </div>
        </div>
    )
}

export default Todo_app


