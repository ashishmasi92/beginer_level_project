import React, { useState } from 'react'
import Card from './Card'
import Expense from './Expense'
import ExpenseItem from './ExpenseItem'

const Budget = () => {
let [list ,setList] = useState([
    {id:Date.now(), item:"fruite", cost:52},
    {id:Date.now(), item:"fruite", cost:592},
    {id:Date.now(), item:"fruite", cost:32},
    {id:Date.now(), item:"fruite", cost:220},
    {id:Date.now(), item:"fruite", cost:888},
])


    return (
        <div>
            <div className='text-3xl text-center mt-4 font-bold'>
                <h1 >My Budget Planner</h1>
            </div>
            <div className='flex flex-col  gap-10 items-center item- mt-15 lg:flex-row justify-evenly  ' >
                <Card
                    color={"bg-gray-200"}
                >
                    <div className='flex justify-between items-center'>
                        <h2 className='text-2xl'>Budget:$2000</h2>
                        <button className='px-2 py-2 bg-blue-600 text-white rounded' >Edit</button>

                    </div>
                </Card>
                <Card
                    color={"bg-blue-200"}

                >
                    <div className='flex justify-between items-center'>
                        <h2 className='text-2xl'>Budget:$2000</h2>

                    </div>
                </Card>
                <Card
                    color={"bg-green-200"}

                >
                    <div className='flex justify-between items-center'>
                        <h2 className='text-2xl'>Budget:$2000</h2>

                    </div>
                </Card>

            </div>
            <div>
                <Expense
                />
            </div>
<div>
    <ExpenseItem
    list={list}
    />
</div>

        </div>
    )
}

export default Budget