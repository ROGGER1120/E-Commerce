import React from 'react'
import { Link, NavLink } from 'react-router-dom';

export const NavBar = () => {
    const navContent = [
        { name: 'Home', link: '/' },
        { name: 'Products', link: '/products' },
        { name: 'Customer Service', link: '/customer-service' },
        { name: 'Cart', link: '/cart' },
    ];
  return (
    <div className='flex fixed px-10 justify-between items-center bg-gray-800 text-white p-4 text-l gap-4  w-full'>
        {/* <nav className='p-6  bg-gray-800 text-white'>
            <ul className='flex space-x-6'>
                <img src="/vite.svg" className='h-8 w-8' />
                <li>Home</li>
                <li>Products</li>
                <li>Customer Service</li>
            </ul>
        </nav> */}
        <h1>Ecom</h1>
        <div className='flex gap-5 justify-between items-center' >
            {navContent.map((NavLink) => (
                <p>{NavLink.name}</p>
            ))}
        </div>
    </div>
  )
}

