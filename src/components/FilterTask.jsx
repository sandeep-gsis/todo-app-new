import { useContext } from 'react'
import { TaskContext } from '../contexts/TaskContextProvider'

const FilterTask = () => {
    const { setTasksFilter } = useContext(TaskContext)
    const filters = ['all', 'active', 'completed']
    // if(tasksFilter === 'all') {
    //     let linkColorSelected = 'bg-blue-600';
    // }

    return (
        <>
            {filters.map((filter, index) => {
                return (
                    <a
                        key={index}
                        className='active:text-blue-600 hover:text-blue-600 focus:text-blue-600'
                        onClick={() => setTasksFilter(filter)}
                        href='/#'
                    >
                        {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </a>
                )
            })}
            {/* <a
                className='active:text-blue-600 hover:text-blue-600'
                onClick={() => setTasksFilter('all')}
                href='/#'
            >
                All
            </a>
            <a onClick={() => setTasksFilter('active')} href='/#'>
                Active
            </a>
            <a onClick={() => setTasksFilter('completed')} href='/#'>
                Completed
            </a> */}
        </>
    )
}
export default FilterTask
