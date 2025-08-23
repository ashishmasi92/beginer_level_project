import React, { useState } from 'react'

const Expense = () => {
    const [expense, setExpense] = useState("")


    return (
        <div>
            <h1 className='text-3xl pl-8 pt-9 font-bold'>Expenses</h1>
            <div className='px-10 mt-3' >
                <input type="text" className='border border-gray-400 outline-none text-2xl w-full  h-10 px-5' placeholder='Type of search ' onChange={(e) => {
                    setExpense(e.target.value)
                }}
                    onKeyPress={(e) => {
                        if (e.key == "Enter") {

                        }
                    }}
                />
            </div>
            <div>

            </div>
        </div>
    )
}

export default Expense