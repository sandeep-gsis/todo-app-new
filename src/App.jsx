import Header from './components/Header'
import Layout from './components/Layout'
import CreateTask from './components/CreateTask'
import TasksList from './components/TasksList'
import { TaskContextProvider } from './contexts/TaskContextProvider'

function App() {
    return (
        <TaskContextProvider>
            <Layout>
                <div className='max-w-[480px] flex flex-col gap-5 md:max-w-[600px] mx-auto px-5 mt-20 md:mt-24 font-primary'>
                    <Header />
                    <CreateTask />
                    <TasksList />
                </div>
            </Layout>
        </TaskContextProvider>
    )
}

export default App
