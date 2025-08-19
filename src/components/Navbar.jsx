import React from 'react'

function Navbar() {
  return (
    <nav className='flex justify-between bg-slate-700 text-white py-2'>
        <div className='logo'>
            <span className=' mx-10 font-bold text-xl '> TodoTask</span>
        </div>
        <ul className=' flex gap-9 mx-10'>
            <li className=' cursor-pointer hover:font-bold transition-all '>Home</li>
            <li className=' cursor-pointer hover:font-bold transition-all '>Your Tasks </li>
        </ul>
    </nav>
  )
}

export default Navbar
