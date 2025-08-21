
import React, { useEffect, useState } from 'react'
import { FaCircle } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
const ShopingList = () => {
    const [total, setTotal] = useState(0)
    const [flag, setFlag] = useState("")
    const [item, setItem] = useState([]);



    function totalCount() {

        item.map((v) => {
            if (v.isSelected) {
                setTotal(total + v.qty)
            }
        })

    }


    useEffect(() => {
        totalCount()
    }, [item])



    function addItem() {
        let trim = flag.trim()

        if (trim) {
            setItem([...item, { itemName: trim, qty: 1, isSelected: false }])
            setFlag("")
        }
    }


    function changeQty(index, delta) {

        let updated = [...item]
        let newQty = updated[index].qty + delta

        if (newQty >= 1) {
            updated[index].qty = newQty
            setItem(updated)
        }


    }


    function toggle(index) {

        let updated = [...item]
        updated[index].isSelected = !updated[index].isSelected
        setItem(updated)
    }





    return (
        <div className='h-screen w-full bg-sky-300 flex justify-center items-center'>
            <div className='h-60 w-90 bg-red-400 shadow-lg'>
                <div className='mt-4 mx-4 bg-red-200 px-2 h-7 rounded flex items-center '>
                    <input type="text" placeholder='add item...' className='w-full text-red-300 outline-none' onChange={(e) => {
                        setFlag(e.target.value)
                    }} />
                    <span className='text-2xl mb-1.5 text-red-500' onClick={addItem} >+</span>
                </div>
                <div className='mt-4 overflow-y-auto overflow-x-hidden max-h-42 py-2'>
                    {
                        item.map((add, index) => {
                            return (
                                <>
                                    <div className=' flex justify-between items-center border-b mx-3 my-3  py-2'>
                                        <div className='flex items-center gap-2 cursor-pointer' onClick={() => {
                                            toggle(index)
                                        }} >
                                            {add.isSelected ? (
                                                <>
                                                    <FaCheckCircle className='text-gray-700' />

                                                </>
                                            ) : (
                                                <>
                                                    <FaCircle className='text-gray-700' />
                                                </>
                                            )}
                                            <span className={`${add.isSelected ? "line-through text-gray-200" : "text-white"}`} >{add.itemName}</span>
                                        </div>
                                        <div className='bg-yellow-50 rounded-2xl'>
                                            <button onClick={() => {
                                                changeQty(index, -1)
                                            }} ><IoIosArrowBack /></button>
                                            <span>{add.qty}</span>
                                            <button onClick={() => {
                                                changeQty(index, 1)

                                            }} ><IoIosArrowForward /></button>
                                        </div>
                                    </div>

                                </>
                            )
                        })
                    }
                    {<div className='flex justify-between items-center text-2xl px-3 '>
                        <span>Total</span>
                        <span>{total}</span>
                    </div>}
                </div>

            </div>
        </div>
    )
}

export default ShopingList
