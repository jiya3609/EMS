import React from 'react'

const AcceptTask = ({ data, handleTaskUpdate }) => {
    const markAsCompleted = () => {
        // Correctly call the update function with the task ID and new status
        handleTaskUpdate(data.id, { active: false, completed: true, failed: false });
    };

    const markAsFailed = () => {
        // Correctly call the update function with the task ID and new status
        handleTaskUpdate(data.id, { active: false, completed: false, failed: true });
    };

    return (
        <div className='flex-shrink-0 h-full w-full sm:w-[300px] p-5 bg-yellow-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='flex flex-wrap sm:flex-nowrap justify-between mt-6 '>
                <button onClick={markAsCompleted} className='bg-green-500 rounded font-medium py-1 px-2 text-xs w-full sm:w-auto mb-2 sm:mb-0'>Mark as Completed</button>
                <button onClick={markAsFailed} className='bg-red-500 rounded font-medium py-1 px-2 text-xs w-full sm:w-auto'>Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask