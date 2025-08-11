import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data, handleTaskUpdate, handleDeleteTask }) => {
    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
            {data.tasks.map((elem) => {
                if (elem.active) {
                    return <AcceptTask key={elem.id} data={elem} handleTaskUpdate={handleTaskUpdate} />
                }
                if (elem.newTask) {
                    return <NewTask key={elem.id} data={elem} handleTaskUpdate={handleTaskUpdate} />
                }
                if (elem.completed) {
                    return <CompleteTask key={elem.id} data={elem} handleDeleteTask={handleDeleteTask} />
                }
                if (elem.failed) {
                    return <FailedTask key={elem.id} data={elem} handleDeleteTask={handleDeleteTask} />
                }
                return null;
            })}
        </div>
    )
}

export default TaskList