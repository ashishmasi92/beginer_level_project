import React, { useState, useReducer } from 'react'

const initialState = 10



const Temp_app = () => {
    const [tempV, setTempV] = useState(10)
    const [tempV2, dispatch] = useReducer(reducer, initialState)
    let bgColorClass = ""

    if (tempV2 < 15) {
        bgColorClass = "bg-blue-500"
    } else if (tempV2 <= 25) {
        bgColorClass = "bg-teal-500"
    } else {
        bgColorClass = "bg-red-500"
    }




    function reducer(state, action) {
        console.log(state, action)
        switch (action.type) {
            case "increment":
                return state + action.payload
                break;
            case "decrement":
                return state - action.payload
            default: return state
                break;
        }

    }

    return (
        <div className='h-screen w-full flex  justify-center items-center ' >

            <div className={`bg-gray-500 w-60 h-90 rounded-2xl flex items-center flex-col`} >
                <div className={`mt-10 border-2 border-white rounded-full ${bgColorClass}    h-40 w-40  flex justify-center items-center text-white text-4xl`} >{tempV2}ºC</div>

                <div className='flex justify-between  w-full px-10 mt-5'>
                    <div className='h-15 w-15 bg-gray-600 text-white border-2 border-white rounded-full text-2xl flex justify-center items-center '>
                        <button onClick={() => {
                            setTempV(tempV + 1)
                            dispatch({ type: "increment", payload: 1 })
                        }} >+</button>
                    </div>
                    <div className='h-15 w-15 bg-gray-600 text-white border-2 border-white rounded-full text-2xl flex justify-center items-center'>
                        <button onClick={() => {
                            setTempV(tempV - 1)
                            dispatch({ type: "decrement", payload: 1 })

                        }} >-</button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Temp_app
