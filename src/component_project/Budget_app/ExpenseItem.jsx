import React from 'react'
import { MdCancel } from "react-icons/md";
const ExpenseItem = ({ list }) => {

    console.log(list);


    return (
        <div className='px-9 mt-5'>
            {
                list && list.map((v) => {
                    return <div className='border border-gray-300 flex justify-between items-center' >
                        <p className='text-2xl  pl-8 py-5'>{v.item}</p>
                        <div className=' text-2xl flex items-center gap-20 mr-4'>
                            <p className='bg-blue-500 text-xl px-2 py-2 rounded-2xl '>${v.cost}</p>
                            <MdCancel />
                        </div>

                    </div>
                })
            }
        </div>
    )
}

export default ExpenseItem