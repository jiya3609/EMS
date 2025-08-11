import React, { useContext } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = ({ handleLogout, data }) => {
    const [userData, setUserData] = useContext(AuthContext);

    const loggedInUser = userData?.find(user => user.id === data.id);

    const handleTaskUpdate = (taskId, newStatus) => {
        if (!userData || !loggedInUser) return;

        const updatedUserData = userData.map(user => {
            if (user.id === loggedInUser.id) {
                const updatedTasks = user.tasks.map(task => {
                    if (task.id === taskId) {
                        return { ...task, ...newStatus };
                    }
                    return task;
                });

                const newCounts = updatedTasks.reduce((counts, task) => {
                    if (task.newTask) counts.newTask += 1;
                    if (task.active) counts.active += 1;
                    if (task.completed) counts.completed += 1;
                    if (task.failed) counts.failed += 1;
                    return counts;
                }, { newTask: 0, active: 0, completed: 0, failed: 0 });

                return { ...user, tasks: updatedTasks, taskCounts: newCounts };
            }
            return user;
        });

        setUserData(updatedUserData);
    };

    const handleDeleteTask = (taskId, taskStatus) => {
        if (!userData || !loggedInUser) return;

        const updatedUserData = userData.map(user => {
            if (user.id === loggedInUser.id) {
                // Filter out the task with the matching taskId
                const updatedTasks = user.tasks.filter(task => task.id !== taskId);
                
                // Recalculate task counts after deletion
                const newCounts = updatedTasks.reduce((counts, task) => {
                    if (task.newTask) counts.newTask += 1;
                    if (task.active) counts.active += 1;
                    if (task.completed) counts.completed += 1;
                    if (task.failed) counts.failed += 1;
                    return counts;
                }, { newTask: 0, active: 0, completed: 0, failed: 0 });

                return { ...user, tasks: updatedTasks, taskCounts: newCounts };
            }
            return user;
        });

        setUserData(updatedUserData);
    };


    if (!loggedInUser) {
        return <div>Loading user data...</div>
    }

    return (
        <div className='p-5 md:p-10 bg-[#1C1C1C] h-screen'>
            <Header handleLogout={handleLogout} data={loggedInUser} />
            <TaskListNumbers data={loggedInUser} />
            <TaskList data={loggedInUser} handleTaskUpdate={handleTaskUpdate} handleDeleteTask={handleDeleteTask} />
        </div>
    );
};

export default EmployeeDashboard