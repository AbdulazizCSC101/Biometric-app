import { Bell, MessageSquare, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className='bg-blue-200 shadow-sm px-6 py-3 flex items-center justify-between'>
      {/* Left Menu */}
      <div className='flex items-center space-x-3'>
        <button className='p-2 rounded-lg hover:bg-gray-100'>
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
            className='lucide lucide-align-left-icon lucide-align-left'
          >
            <path d='M15 12H3' />
            <path d='M17 18H3' />
            <path d='M21 6H3' />
          </svg>
        </button>
      </div>
      {/* Right: search icon and profile */}
      <div className='flex items-center space-x-5'>
        {/* Search box */}
        <div className='relative'>
          <input
            type='text'
            placeholder='Search here...'
            className='border rounded-full pl-10 pr-3 py-1 text-sm focus:outline-none'
          />
          <div className='absolute right-2 top-1.5 w-6 h-6 text-gray-400'>
            <svg
              width='16'
              height='16'
              viewBox='0 0 16 16'
              fill='currentColor'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path d='M15.358 15.1539L11.4851 11.3431C12.4993 10.2412 13.1225 8.78399 13.1225 7.18049C13.122 3.75029 10.2966 0.969971 6.81098 0.969971C3.3254 0.969971 0.5 3.75029 0.5 7.18049C0.5 10.6107 3.3254 13.391 6.81098 13.391C8.31699 13.391 9.69827 12.8701 10.7833 12.0041L14.6711 15.83C14.8605 16.0167 15.1681 16.0167 15.3575 15.83C15.5474 15.6434 15.5474 15.3406 15.358 15.1539ZM6.81098 12.4355C3.8618 12.4355 1.47103 10.0827 1.47103 7.18049C1.47103 4.27823 3.8618 1.92549 6.81098 1.92549C9.76019 1.92549 12.1509 4.27823 12.1509 7.18049C12.1509 10.0827 9.76019 12.4355 6.81098 12.4355Z' />
            </svg>
          </div>
        </div>
        {/* Notification */}
        <button className='relative'>
          <Bell className='w-5 h-5 text-gray-600' />
          <div className=' absolute top-0 right-0 bg-red-500  text-white text-xs w-1.5 h-1.5 flex items-center justify-center rounded-full'></div>
        </button>
        {/* Messages */}
        <button className='relative'>
          <MessageSquare className='w-5 h-5 text-gray-600' />
          <div className=' absolute top-0 right-0 bg-red-500  text-white text-xs w-1.5 h-1.5 flex items-center justify-center rounded-full'></div>
        </button>

        {/* Profile */}
        <div className='flex items-center space-x-2 cursor-pointer'>
          <img
            src='./Admin icon.png'
            alt='Admin'
            className='w-10 h-10 rounded-full object-cover'
          />
          <span className='text-sm font-bold font-sans text-gray-700'>
            Admin
          </span>
          <ChevronDown className='w-5 h-5 text-gray-600' />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
