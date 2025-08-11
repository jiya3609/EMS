import React, { createContext, useEffect, useState } from 'react'

export const AuthContext = createContext()

const initialData = {
    employees: [
        {
            "id": 1,
            "firstName": "Jiya",
            "role": "employee",
            "email": "jiyapandit15@gmail.com",
            "password": "123",
            "taskCounts": {
                "active": 1,
                "newTask": 0,
                "completed": 1,
                "failed": 0
            },
            "tasks": [
                {
                    "id": 101,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Update website",
                    "taskDescription": "Revamp the homepage design",
                    "taskDate": "2024-10-12",
                    "category": "Design"
                },
                {
                    "id": 102,
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "taskTitle": "Client meeting",
                    "taskDescription": "Discuss project requirements",
                    "taskDate": "2024-10-10",
                    "category": "Meeting"
                }
            ]
        },
        {
            "id": 2,
            "firstName": "Sneha",
            "role": "employee",
            "email": "snehapandit15@example.com",
            "password": "123",
            "taskCounts": {
                "active": 1,
                "newTask": 0,
                "completed": 1,
                "failed": 0
            },
            "tasks": [
                {
                    "id": 201,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Database optimization",
                    "taskDescription": "Optimize queries for better performance",
                    "taskDate": "2024-10-11",
                    "category": "Database"
                },
                {
                    "id": 202,
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "taskTitle": "Design new feature",
                    "taskDescription": "Create mockups for the new feature",
                    "taskDate": "2024-10-09",
                    "category": "Design"
                }
            ]
        },
        {
            "id": 3,
            "firstName": "Ravi",
            "role": "employee",
            "email": "employee3@example.com",
            "password": "123",
            "taskCounts": {
                "active": 2,
                "newTask": 1,
                "completed": 1,
                "failed": 0
            },
            "tasks": [
                {
                    "id": 301,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Prepare presentation",
                    "taskDescription": "Prepare slides for upcoming client presentation",
                    "taskDate": "2024-10-13",
                    "category": "Presentation"
                },
                {
                    "id": 302,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Code review",
                    "taskDescription": "Review the codebase for optimization",
                    "taskDate": "2024-10-12",
                    "category": "Development"
                },
                {
                    "id": 303,
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "taskTitle": "Testing",
                    "taskDescription": "Test the latest build for bugs",
                    "taskDate": "2024-10-08",
                    "category": "QA"
                },
                {
                    "id": 304,
                    "active": false,
                    "newTask": true,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "New task for Ravi",
                    "taskDescription": "This is a brand new task",
                    "taskDate": "2024-10-20",
                    "category": "Dev"
                }
            ]
        },
        {
            "id": 4,
            "firstName": "Priya",
            "role": "employee",
            "email": "employee4@example.com",
            "password": "123",
            "taskCounts": {
                "active": 2,
                "newTask": 0,
                "completed": 0,
                "failed": 0
            },
            "tasks": [
                {
                    "id": 401,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Write documentation",
                    "taskDescription": "Update the project documentation",
                    "taskDate": "2024-10-13",
                    "category": "Documentation"
                },
                {
                    "id": 402,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Set up CI/CD",
                    "taskDescription": "Implement continuous integration pipeline",
                    "taskDate": "2024-10-11",
                    "category": "DevOps"
                }
            ]
        },
        {
            "id": 5,
            "firstName": "Karan",
            "role": "employee",
            "email": "karan@example.com",
            "password": "123",
            "taskCounts": {
                "active": 2,
                "newTask": 1,
                "completed": 1,
                "failed": 0
            },
            "tasks": [
                {
                    "id": 501,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "UI redesign",
                    "taskDescription": "Redesign the user interface for better UX",
                    "taskDate": "2024-10-14",
                    "category": "Design"
                },
                {
                    "id": 502,
                    "active": false,
                    "newTask": false,
                    "completed": true,
                    "failed": false,
                    "taskTitle": "Deploy new build",
                    "taskDescription": "Deploy the latest build to production",
                    "taskDate": "2024-10-09",
                    "category": "DevOps"
                },
                {
                    "id": 503,
                    "active": true,
                    "newTask": false,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "Client feedback",
                    "taskDescription": "Gather feedback from clients after product launch",
                    "taskDate": "2024-10-12",
                    "category": "Support"
                },
                {
                    "id": 504,
                    "active": false,
                    "newTask": true,
                    "completed": false,
                    "failed": false,
                    "taskTitle": "New task for Karan",
                    "taskDescription": "This is a brand new task",
                    "taskDate": "2024-10-20",
                    "category": "Design"
                }
            ]
        }
    ],
    admin: {
        id: 0,
        firstName: "Admin",
        email: "admin@me.com",
        password: "123",
        role: "admin",
    }
};

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const storedData = localStorage.getItem('userData');
        if (storedData) {
            setUserData(JSON.parse(storedData));
        } else {
            const combinedData = [initialData.admin, ...initialData.employees];
            localStorage.setItem('userData', JSON.stringify(combinedData));
            setUserData(combinedData);
        }
    }, []);

    useEffect(() => {
        if (userData) {
            localStorage.setItem('userData', JSON.stringify(userData));
        }
    }, [userData]);

    return (
        <AuthContext.Provider value={[userData, setUserData]}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider