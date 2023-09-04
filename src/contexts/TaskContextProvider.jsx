import { useState, createContext } from 'react'
import uuid from 'react-uuid'

const TaskContext = createContext()

const TaskContextProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(false)
    const initialState = [
        {
            id: uuid(),
            item: 'First Item',
            isComplete: false,
        },
        {
            id: uuid(),
            item: 'Second Item',
            isComplete: false,
        },
        {
            id: uuid(),
            item: 'Third Item',
            isComplete: false,
        },
        {
            id: uuid(),
            item: 'Fourth Item',
            isComplete: false,
        },
    ]
    const [tasks, setTasks] = useState(initialState)
    const [tasksList, setTasksList] = useState([])
    const [tasksFilter, setTasksFilter] = useState('all')

    const changeTheme = () => {
        setIsDarkMode((prevMode) => !prevMode)
    }
    return (
        <TaskContext.Provider
            value={{
                isDarkMode,
                changeTheme,
                tasks,
                setTasks,
                tasksList,
                setTasksList,
                tasksFilter,
                setTasksFilter,
            }}
        >
            {children}
        </TaskContext.Provider>
    )
}

export { TaskContext, TaskContextProvider }
