import React,{useState} from 'react'

import { useSelector, useDispatch } from 'react-redux'
import { addTodo, deleteTodo, updateTodo } from '../redux/features/todoslice'
const TodoForm = () => {
    const [title, setTitle] = useState("")
    const task = useSelector(x => x.todo)
    const dispatch = useDispatch()


    
    return (
        <div className='my-3'>

            <form onSubmit={(e) => {
                e.preventDefault()

                dispatch(addTodo(title))
                setTitle("")



            }} >
                <div className='px-5'>
                    <input type="text" onChange={(e) => setTitle(e.target.value)} placeholder='add todo...'
                        value={title}
                        className='border border-gray-300 outline-none h-10 rounded w-full px-6 text-xl' />
                </div>

                <button className='ml-5 my-2 border text-white text-xl bg-blue-500 px-3 py-1 rounded w-25 h-10' type='submit'>Sumit</button>
            </form>



        </div>
    )
}

export default TodoForm
