import React from 'react'

const Header = ({ handleLogout, data }) => {
    const username = data ? data.firstName : 'Admin'
    return (
        <div className='flex flex-col md:flex-row items-start md:items-end justify-between'>
            <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>{username} 👋</span></h1>
            <button onClick={handleLogout} className='bg-red-600 text-base font-medium text-white px-5 py-2 rounded-sm mt-4 md:mt-0'>Log Out</button>
        </div>
    )
}

export default Header