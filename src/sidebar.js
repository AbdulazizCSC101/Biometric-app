import React from 'react';
import { NavLink } from 'react-router-dom';
import { House } from 'lucide-react'; // assuming you’re using lucide-react

function Sidebar() {
  return (
    <aside className='w-64 bg-blue-600 text-white min-h-screen space-y-1'>
      {/* Logo */}
      <div className='p-6 py-3 text-2xl font-bold tracking-wide'>Neo</div>

      <nav className='flex-1 space-y-2 overflow-y-auto'>
        {/* MAIN */}
        <h1 className='text-base font-semibold font-sans px-4'>Main</h1>

        {/* Dashboard */}
        <NavLink
          to='/'
          className={({ isActive }) =>
            `flex items-center space-x-2 w-full px-4 py-2 rounded-l-full ${
              isActive ? 'bg-white text-blue-600 font-bold' : 'text-white'
            }`
          }
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-ship-wheel'
          >
            <circle cx='12' cy='12' r='8' />
            <path d='M12 2v7.5' />
            <path d='m19 5-5.23 5.23' />
            <path d='M22 12h-7.5' />
            <path d='m19 19-5.23-5.23' />
            <path d='M12 14.5V22' />
            <path d='M10.23 13.77 5 19' />
            <path d='M9.5 12H2' />
            <path d='M10.23 10.23 5 5' />
            <circle cx='12' cy='12' r='2.5' />
          </svg>
          <h1 className='text-lg font-semibold font-sans'>Dashboard</h1>
        </NavLink>

        {/* Apps (static for now) */}
        <div className='flex items-center space-x-2 w-full px-4 py-2 text-white'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='2'
            stroke-linecap='round'
            stroke-linejoin='round'
            class='lucide lucide-package-icon lucide-package'
          >
            {' '}
            <path d='M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z' />{' '}
            <path d='M12 22V12' /> <polyline points='3.29 7 12 12 20.71 7' />{' '}
            <path d='m7.5 4.27 9 5.15' />{' '}
          </svg>
          <h1 className='text-lg font-semibold font-sans'>Apps</h1>
        </div>

        {/* EMPLOYEE */}
        <div className='space-y-3'>
          <p className='text-base font-semibold font-sans px-4'>Employee</p>
          <ul className='space-y-1'>
            <li>
              <NavLink
                to='/employees'
                className={({ isActive }) =>
                  `flex items-center text-lg px-4 py-2 font-sans rounded-lg ${
                    isActive
                      ? 'bg-white text-blue-600 font-bold'
                      : 'hover:bg-blue-500'
                  }`
                }
              >
                <House className='w-7 h-7 mr-3' />
                Employees
              </NavLink>
            </li>

            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Clients
            </li>

            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Projects
            </li>

            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Tickets
            </li>
          </ul>
        </div>

        {/* HR (unchanged, you can convert to NavLink later if you want) */}
        <div className='space-y-3'>
          <p className='text-base font-semibold font-sans px-4'>HR</p>
          <ul className='space-y-1'>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Accounts
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Payroll
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Policies
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Reports
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Performance
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Goals
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Training
            </li>
            <li className='flex items-center text-lg px-4 py-2 font-sans hover:bg-blue-500 rounded-lg'>
              <House className='w-7 h-7 mr-3' />
              Promotion
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
