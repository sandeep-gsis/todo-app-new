import { useContext } from 'react'
import { TaskContext } from '../contexts/TaskContextProvider'

const Task = () => {
    const { setTasks, tasks, tasksList, setTasksList } = useContext(TaskContext)

    const handleCheckClick = (taskId) => {
        let updatedTasks = tasks.map((task) => {
            if (task.id === taskId) {
                return { ...task, isComplete: !task.isComplete }
            }
            return task
        })
        setTasks(updatedTasks)
    }

    const deleteTask = (taskIdToDel, e) => {
        let filteredTasks = tasksList.filter((task) => task.id !== taskIdToDel)
        setTasks(filteredTasks)
    }
    return (
        tasksList.length > 0 &&
        tasksList.map((task) => {
            return (
                <li
                    key={task.id}
                    className=' first:rounded-t-md last:rounded-b-md px-4 py-2 md:py-3 dark:bg-dm-vd-blue-desat bg-white'
                >
                    <div
                        className={`${
                            task.isComplete ? 'text-gray-300' : ''
                        } flex gap-2 items-center bg-white dark:bg-inherit`}
                    >
                        <input
                            defaultChecked={task.isComplete}
                            className={`
                        
                       
                        
                        
                        ${
                            task.isComplete
                                ? 'checked:bg-[url("./images/icon-check.svg"),linear-gradient(to_right_bottom,#57ddff,#c058f3)] checked:bg-[length:.6rem_.6rem,cover]'
                                : ''
                        }
                        focus:ring-offset-0
                        focus:ring-0
                        hover:ring-2
                        bg-transparent
                        border-gray-200
                        dark:border-dm-vd-blue-gray 
                        rounded-full 
                        w-6 h-6`}
                            value=''
                            type='checkbox'
                            onChange={() => handleCheckClick(task.id)}
                        />
                        <input
                            className={`${
                                task.isComplete
                                    ? 'line-through dark:text-gray-600'
                                    : 'dark:text-gray-500'
                            } px-4 focus:ring-0 dark:focus:border-none focus:border focus:outline-dm-vd-blue-gray w-full bg-transparent border-none`}
                            type='text'
                            disabled
                            value={task.item}
                        />
                        <button
                            className='dark:bg-transparent dark:text-dm-vd-blue-gray'
                            onClick={(e) => deleteTask(task.id, e)}
                        >
                            <img
                                src='./images/icon-cross.svg'
                                alt='Close Button'
                            />
                        </button>
                    </div>
                </li>
            )
        })
    )
}
export default Task
