import { useState, useContext } from 'react'
import { TaskContext } from './../contexts/TaskContextProvider'
import uuid from 'react-uuid'

const CreateTask = () => {
    const { setTasks } = useContext(TaskContext)
    const [task, setTask] = useState('')

    const handleKeyPress = (e) => {
        if (e.keyCode === 13) {
            if (e.target.value !== '') {
                setTasks((prevTasks) => [
                    ...prevTasks,
                    { id: uuid(), item: task, isComplete: false },
                ])
            }
            setTask('')
        }
    }

    return (
        <section>
            <div
                className='
                            flex 
                            gap-2 
                            items-center 
                            bg-white 
                            dark:bg-dm-vd-blue-desat 
                            py-2 px-4  
                            rounded-md'
            >
                <input
                    className='
                                bg-transparent border
                                border-gray-200  
                                dark:border-dm-vd-blue-gray 
                                rounded-full 
                                w-6 h-6'
                    value=''
                    type='checkbox'
                    disabled
                />
                <input
                    className='
                                px-4 
                                focus:outline-0
                                focus:placeholder-gray-200 
                                focus:outline-offset-0  
                                focus:ring-0  
                                dark:focus:border-none 
                                focus:outline-dm-vd-blue-gray 
                                w-full 
                                bg-transparent 
                                border-none'
                    type='text'
                    placeholder='Create a new todo'
                    onKeyDown={handleKeyPress}
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />
            </div>
        </section>
    )
}
export default CreateTask
