import { useContext, useState, useEffect } from 'react'
import { TaskContext } from '../contexts/TaskContextProvider'
import FilterTask from './FilterTask'
import Task from './Task'

const TasksList = () => {
    const { tasks, setTasks, tasksList, setTasksList, tasksFilter } =
        useContext(TaskContext)

    const handleFilterChange = () => {
        switch (tasksFilter) {
            case 'all':
                setTasksList(tasks)
                break
            case 'active':
                setTasksList(tasks.filter((task) => task.isComplete === false))
                break
            case 'completed':
                setTasksList(tasks.filter((task) => task.isComplete === true))
                break
            default:
                console.log('Filter Out of Bounds')
        }
    }

    useEffect(() => {
        handleFilterChange()
    }, [tasksFilter, tasks])

    // useEffect(() => {
    //     if (tasksFilter === 'all') {
    //         console.log('Inside All')
    //         setTasksList(tasks)
    //     } else if (tasksFilter === 'active') {
    //         console.log('Inside Active')
    //         const activeTasks = tasks.filter((task) => !task.isComplete)
    //         console.log(activeTasks)
    //         setTasksList(activeTasks)
    //     } else if (tasksFilter === 'completed') {
    //         console.log('Inside Completed')
    //         const completedTasks = tasks.filter((task) => task.isComplete)
    //         setTasksList(completedTasks)
    //     } else console.log('Error')
    // }, [tasksFilter, tasks])

    const handleClearCompleted = () => {
        let updatedTasks = tasks.filter((task) => task.isComplete === false)
        setTasks(updatedTasks)
    }

    const itemsLeft = () => {
        return tasks.filter((task) => task.isComplete === false).length
    }

    return (
        <>
            <section className='shadow-2xl text-sm text-gray-600 dark:bg-dm-vd-blue-desat dark:shadow-xl bg-white rounded-lg'>
                <ul className='flex flex-col divide-y dark:divide-dm-vd-blue-gray '>
                    <Task tasksList={tasksList} />
                    <li
                        className={`${
                            tasksList.length === 0 ? 'hidden' : ' flex'
                        }  py-3 px-4 text-gray-400  `}
                    >
                        <p>{itemsLeft()} items left</p>
                        <a
                            className='ml-auto hover:text-gray-600 hover:font-medium cursor-pointer'
                            onClick={handleClearCompleted}
                        >
                            Clear Completed
                        </a>
                    </li>
                    <li className='md:flex hidden justify-center md:gap-10 text-gray-400 dark:bg-dm-vd-blue-desat bg-white py-3 px-4 shadow-md rounded-b-lg'>
                        <FilterTask />
                    </li>
                </ul>
            </section>
            <div
                className='flex items-center justify-center 
                            md:hidden gap-6 mt-1 text-gray-400 dark:bg-dm-vd-blue-desat dark:shadow-xl bg-white py-3 px-4 shadow-md rounded-b-lg'
            >
                <FilterTask />
            </div>
        </>
    )
}
export default TasksList
