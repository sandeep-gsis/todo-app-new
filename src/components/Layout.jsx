import { useContext } from 'react'
import { TaskContext } from '../contexts/TaskContextProvider'

const Layout = ({ children }) => {
    const { isDarkMode } = useContext(TaskContext)
    // console.log('Dark Mode Theme in Layout is ', isDarkMode)
    const bgDesktopImage = isDarkMode
        ? 'md:bg-[url("./images/bg-desktop-dark.jpg")]'
        : 'md:bg-[url("./images/bg-desktop-light.jpg")]'
    const bgMobileImage = isDarkMode
        ? 'bg-[url("./images/bg-mobile-dark.jpg")]'
        : 'bg-[url("./images/bg-mobile-light.jpg")]'
    return (
        <div className={isDarkMode ? 'dark' : 'light'}>
            <section className='w-screen h-screen dark:bg-dm-vd-blue bg-lm-vl-gray '>
                <div
                    className={`w-full absolute h-52 md:h-80 ${bgMobileImage} ${bgDesktopImage} bg-cover bg-no-repeat`}
                >
                    {children}
                </div>
            </section>
        </div>
    )
}
export default Layout
