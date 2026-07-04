import React from 'react'

const Navbar = () => {
  return (
    <div className='navbar'>
        <ul className='flex gap-5 bg-black p-3 '>
            <li className='my-auto text-3xl text-emerald-500 p-2 font-play hover:bg-violet-500 hover:rounded-2xl'>Todo List</li>
            <li className='text-4xl text-emerald-500 p-2 font-play hover:bg-violet-500 hover:rounded-2xl ml-auto'>A.S</li>
        </ul>

    </div>
  )
}

export default Navbar
