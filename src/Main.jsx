import React, { useState } from 'react'

function Main() {
    const [task, setTask] = useState([])
    const [input, setInput] = useState('')

    const add = (e) => {
        if (input.trim()) {
            setTask([...task, input.trim()])
            setInput('')
        }
    }

    return (
        <>
            <div className="container max-w-[500px] mx-auto py-30 px-10 lg:px-0">
                <div className='todo flex flex-col items-center gap-4 h-auto bg-white opacity-80 rounded-2xl p-6 lg:p-12'>
                    <h4 className='text-white text-xl md:text-3xl font-bold'>To-Do List App</h4>
                    <div className='flex flex-col lg:flex-row items-center gap-5 w-full max-w-[600px]'>
                        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} type="text" className='w-full flex-1 bg-white py-2 px-3 text-sm lg:px-6 lg:text-xl rounded-md outline-none' placeholder='Add a new task' />
                        <button onClick={add} className='text-black bg-[#B4DED2] py-2 px-3 md:px-6 rounded-md cursor-pointer hover:bg-[#b2e7d9]'>Add</button>
                    </div>
                    <div className='w-full max-w-[500px]'>
                        <ul className='flex flex-col gap-3 w-full'>
                            {
                                task.map((item, i) => (
                                    <li className='flex justify-between gap-2 flex-wrap text-md md:text-xl' key={i}>
                                        <span className='text-white'>{item}</span>
                                        <button className='cursor-pointer bg-red-500 rounded-2xl py-2 px-3 md:px-6 text-white shadow-[0, 0, 0, 0.2]' onClick={() => setTask([...task.filter((_, index) => index !== i)])}>Delete</button>
                                    </li>
                                ))}
                        </ul>
                    </div>
                </div >
            </div >
        </>
    )
}

export default Main