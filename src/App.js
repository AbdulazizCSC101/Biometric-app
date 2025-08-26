import './App.css';
import Navbar from './navbar';
import Sidebar from './sidebar';
import Section from './section1';
import Section2 from './section2';
function App() {
  return (
    <>
      <div className='flex min-h-screen'>
        {/* Sidebar takes the left side */}
        <Sidebar />

        {/* Main content area (Navbar + Sections) */}
        <div className='flex-1 flex flex-col'>
          <Navbar />

          {/* Page Content */}
          <main className='p-6'>
            <Section />
            <Section2 />
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
