import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import './App.css';
import Navbar from './navbar';
import Sidebar from './sidebar';
import Section from './section1';
import Section2 from './section2';
import Employees from './employees';

function App() {
  return (
    <>
      <Router>
        <div className='flex min-h-screen'>
          {/* Sidebar takes the left side */}
          <Sidebar />

          {/* Main content area (Navbar + Sections) */}
          <div className='flex-1 flex flex-col'>
            <Navbar />

            {/* Page Content */}
            <main className='p-6 flex-1'>
              <Routes>
                {/* Redirect root to dashboard/section1 */}
                <Route
                  path='/'
                  element={
                    <>
                      <Section />
                      <Section2 />
                    </>
                  }
                />

                {/* Employees route */}
                <Route path='/employees' element={<Employees />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </>
  );
}

export default App;
