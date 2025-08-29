import React from 'react'
import { Link, NavLink } from 'react-router-dom';

export const NavBar = () => {
  return (
    <div className='flex px-10 justify-between items-center bg-gray-800 text-white p-4 text-l gap-4  w-full'>
        <nav>
            <ul className='flex gap-5 justify-between items-center' >
                <a href='/'><li>Home</li></a>
                <a href='/products'><li>Products</li></a>
            </ul>
        </nav>
    </div>
  )
}

