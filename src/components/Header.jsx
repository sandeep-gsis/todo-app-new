import { useContext } from 'react'
import { TaskContext } from '../contexts/TaskContextProvider'

const Header = () => {
    const { isDarkMode, changeTheme } = useContext(TaskContext)
    const imageToggle = isDarkMode ? 'icon-sun.svg' : 'icon-moon.svg'

    const toggleThemeHandler = () => changeTheme()

    return (
        <div className='flex items-center'>
            <h1 className='uppercase text-white text-3xl tracking-[0.25em] font-semibold md:text-4xl'>
                To Do
            </h1>
            <img
                className='w-5 h-5 ml-auto'
                src={`./images/${imageToggle}`}
                alt='Toggle Icon'
                onClick={toggleThemeHandler}
            />
        </div>
    )
}
export default Header
