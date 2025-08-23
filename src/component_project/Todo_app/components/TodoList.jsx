import React, { useState } from 'react'
import { deleteTodo, updateTodo } from '../redux/features/todoslice'
import { useDispatch, useSelector } from 'react-redux'
const TodoList = () => {
    let todolist = useSelector(x => x.todo)
    console.log(todolist);
    


let dispatch = useDispatch()
    // let todo = [
    //     { id: Date.now(), title: "todo 1", isComplete: false },
    //     { id: Date.now(), title: "todo 2", isComplete: false },
    //     { id: Date.now(), title: "todo 3", isComplete: false },
    //     { id: Date.now(), title: "todo 4", isComplete: false },
    //     { id: Date.now(), title: "todo 5", isComplete: false },
    // ]

function completed(){


}


    return (
        <div>

            {
                todolist && todolist.map((v) => {
                    return <div className={`w-full h-15 flex justify-between items-center px-5 mb-4 border border-gray-300 ${v.completed?"bg-green-200":""} `}>
                        <div className='flex gap-5'>
                            <input type="checkbox" checked={v.completed} onChange={(e)=>{
                               dispatch(updateTodo({id:v.id,completed:!v.completed}))
                            }} />
                            <p className='text-xl'>{v.title}</p>
                        </div>
                        <div>
                            <button onClick={()=>{
                                dispatch(deleteTodo(v.id))

                            }} className='px-2 py-2 w-21  bg-red-700 text-white font-light rounded'>Delete</button>
                        </div>
                    </div>
                })
            }

        </div>
    )
}

export default TodoList