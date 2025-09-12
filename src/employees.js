import React, { useState, useRef } from 'react';
import Webcam from 'react-webcam';

const Employees = () => {
  const [open, setOpen] = useState(false);
  const [employees, setEmployees] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [imageBase64, setImageBase64] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Capture function
  const capture = (webcamRef) => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      setImageBase64(imageSrc);
      setSuccessMsg('Image Successful!');
      setTimeout(() => {
        setIsCameraOpen(false); // close popup after success
        setSuccessMsg('');
      }, 1500);
    }
  };

  // Webcam settings
  const videoConstraints = {
    width: 300,
    height: 200,
    facingMode: 'user', // "environment" for back camera on mobile
  };

  const webcamRef = useRef(null);

  return (
    <div class='p-6 space-y-8'>
      <div class='flex justify-between items-center mb-6'>
        <h1 class='text-2xl font-bold font-Sora text-gray-800'>Employees</h1>
        <button
          onClick={() => setOpen(true)}
          class='bg-blue-600 text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-blue-700 transition'
          id='addUserBtn'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='2'
            stroke-linecap='round'
            stroke-linejoin='round'
            class='lucide lucide-user-plus-icon lucide-user-plus'
          >
            <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' />
            <circle cx='9' cy='7' r='4' />
            <line x1='19' x2='19' y1='8' y2='14' />
            <line x1='22' x2='16' y1='11' y2='11' />
          </svg>
          <span className='font-Sora text-sm'>Add Employee</span>
        </button>

        {/* Popup form */}
        {/* Popup Form */}
        {/* Popup Form */}
        {open && (
          <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-40'>
            <div className='bg-white rounded-xl shadow-lg p-6 w-96 space-y-4 relative'>
              {/* Close (X) Button */}
              <button
                onClick={() => setOpen(false)}
                className='absolute top-3 right-3 text-gray-500 hover:text-gray-700'
              >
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
                  class='lucide lucide-x-icon lucide-x'
                >
                  <path d='M18 6 6 18' />
                  <path d='m6 6 12 12' />
                </svg>
              </button>

              <h2 className='text-xl font-bold text-gray-800'>Add New User</h2>

              {/* Name */}
              <div>
                <label className='block text-sm font-medium'>Name</label>
                <input
                  type='text'
                  placeholder='Enter name'
                  className='w-full p-2 border rounded-lg mt-1'
                />
              </div>

              {/* Facility */}
              <div>
                <label className='block text-sm font-medium'>Facility</label>
                <input
                  type='text'
                  placeholder='Enter facility'
                  className='w-full p-2 border rounded-lg mt-1'
                />
              </div>

              {/* Faculty */}
              <div>
                <label className='block text-sm font-medium'>Faculty</label>
                <input
                  type='text'
                  placeholder='Enter faculty'
                  className='w-full p-2 border rounded-lg mt-1'
                />
              </div>

              {/* Start Camera Button */}

              {/* Done Button */}
              <div className='flex justify-end mt-4'>
                <button
                  onClick={() => setOpen(false)}
                  className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Table */}
      <div class='bg-white rounded-lg shadow-md p-6'>
        <table class='w-full text-left'>
          <thead>
            <tr class='border-b'>
              <th class='py-3 px-4 font-medium font-Sora text-gray-600'>
                Serial No.
              </th>
              <th class='py-3 px-4 font-medium font-Sora text-gray-600'>
                Name
              </th>
              <th class='py-3 px-4 font-medium font-Sora text-gray-600'>
                Department
              </th>
              <th class='py-3 px-4 font-medium font-Sora text-gray-600'>
                Facility
              </th>
              <th class='py-3 px-4 font-medium font-Sora text-gray-600 text-right'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class='border-b hover:bg-gray-50'>
              <td class='py-3 px-4 font-Sora text-gray-700'>1</td>
              <td class='py-3 px-4 font-Sora text-gray-700'>John Doe</td>
              <td class='py-3 px-4 font-Sora text-gray-700'>Engineering</td>
              <td class='py-3 px-4 font-Sora text-gray-700'>Lab A</td>
              <td class='py-3 px-4 text-right space-x-3'>
                {/* Camera SVG to open form */}
                <button
                  class='
                   hover:text-green-700'
                  onClick={() => setIsCameraOpen(true)}
                  title='Capture Image'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-camera-icon lucide-camera'
                  >
                    <path d='M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z' />
                    <circle cx='12' cy='13' r='3' />
                  </svg>
                </button>

                <button
                  class=' hover:text-blue-700'
                  onClick={() => setEmployees(true)}
                  title='Edit Employee'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-pencil-icon lucide-pencil'
                  >
                    <path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z' />
                    <path d='m15 5 4 4' />
                  </svg>
                </button>
                <button
                  class='
                   hover:text-red-700 font-Sora'
                  onClick={() => setShowDelete(true)}
                  title='Delete Employee'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-trash2-icon lucide-trash-2'
                  >
                    <path d='M10 11v6' />
                    <path d='M14 11v6' />
                    <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' />
                    <path d='M3 6h18' />
                    <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                  </svg>
                </button>
              </td>
            </tr>
            <tr class='border-b hover:bg-gray-50'>
              <td class='py-3 px-4 text-gray-700'>2</td>
              <td class='py-3 px-4 text-gray-700'>Jane Smith</td>
              <td class='py-3 px-4 text-gray-700'>Science</td>
              <td class='py-3 px-4 text-gray-700'>Research Center</td>
              <td class='py-3 px-4 text-right space-x-3'>
                <button
                  className=' hover:text-green-700'
                  onClick={() => setIsCameraOpen(true)}
                  title='Capture Image'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-camera-icon lucide-camera'
                  >
                    <path d='M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z' />
                    <circle cx='12' cy='13' r='3' />
                  </svg>
                </button>
                <button
                  class=' hover:text-blue-700'
                  onClick={() => setEmployees(true)}
                  title='Edit Employee'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-pencil-icon lucide-pencil'
                  >
                    <path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z' />
                    <path d='m15 5 4 4' />
                  </svg>
                </button>
                <button
                  class=' hover:text-red-700'
                  onClick={() => setShowDelete(true)}
                  title='Delete Employee'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-trash2-icon lucide-trash-2'
                  >
                    <path d='M10 11v6' />
                    <path d='M14 11v6' />
                    <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' />
                    <path d='M3 6h18' />
                    <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                  </svg>
                </button>
              </td>
            </tr>
            <tr class='border-b hover:bg-gray-50'>
              <td class='py-3 px-4 text-gray-700'>3</td>
              <td class='py-3 px-4 text-gray-700'>Mike Johnson</td>
              <td class='py-3 px-4 text-gray-700'>Arts</td>
              <td class='py-3 px-4 text-gray-700'>Studio C</td>
              <td class='py-3 px-4 text-right space-x-3'>
                <button
                  className=' hover:text-green-700'
                  onClick={() => setIsCameraOpen(true)}
                  title='Capture Image'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-camera-icon lucide-camera'
                  >
                    <path d='M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z' />
                    <circle cx='12' cy='13' r='3' />
                  </svg>
                </button>
                <button
                  class=' hover:text-blue-700'
                  onClick={() => setEmployees(true)}
                  title='Edit Employee'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-pencil-icon lucide-pencil'
                  >
                    <path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z' />
                    <path d='m15 5 4 4' />
                  </svg>
                </button>
                <button
                  class=' hover:text-red-700'
                  onClick={() => setShowDelete(true)}
                  title='Delete Employee'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    stroke-width='2'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    class='lucide lucide-trash2-icon lucide-trash-2'
                  >
                    <path d='M10 11v6' />
                    <path d='M14 11v6' />
                    <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' />
                    <path d='M3 6h18' />
                    <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        {/* Popup Edit Form */}
        {employees && (
          <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-40'>
            <div className='bg-white rounded-xl shadow-lg p-6 w-96 space-y-4 relative'>
              {/* Close (X) Button */}
              <button
                onClick={() => setEmployees(false)}
                className='absolute top-3 right-3 text-gray-500 hover:text-gray-700'
              >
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
                  class='lucide lucide-x-icon lucide-x'
                >
                  <path d='M18 6 6 18' />
                  <path d='m6 6 12 12' />
                </svg>
              </button>

              <h2 className='text-xl font-bold text-gray-800'>Edit Employee</h2>

              {/* Name */}
              <div>
                <label className='block text-sm font-medium'>Name</label>
                <input
                  type='text'
                  defaultValue='John Doe'
                  className='w-full p-2 border rounded-lg mt-1'
                />
              </div>

              {/* Facility */}
              <div>
                <label className='block text-sm font-medium'>Facility</label>
                <input
                  type='text'
                  defaultValue='Main Office'
                  className='w-full p-2 border rounded-lg mt-1'
                />
              </div>

              {/* Faculty */}
              <div>
                <label className='block text-sm font-medium'>Faculty</label>
                <input
                  type='text'
                  defaultValue='Engineering'
                  className='w-full p-2 border rounded-lg mt-1'
                />
              </div>

              {/* Buttons */}
              <div className='flex justify-end gap-3 mt-4'>
                <button
                  onClick={() => setEmployees(false)}
                  className='px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500'
                >
                  Cancel
                </button>
                <button
                  onClick={() => setEmployees(false)}
                  className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {showDelete && (
          <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-40'>
            <div className='bg-white rounded-xl shadow-lg p-6 w-96 space-y-4 relative'>
              {/* Close Button */}
              <button
                onClick={() => setShowDelete(false)}
                className='absolute top-2 right-2 text-gray-500 hover:text-gray-700'
              >
                ✕
              </button>

              {/* Modal Content */}
              <h2 className='text-lg  font-Sora font-bold text-gray-800'>
                Delete Employee
              </h2>
              <p className='text-gray-600 font-Anton'>
                Are you sure you want to delete this employee? This action
                cannot be undone.
              </p>

              <div className='flex justify-end space-x-3 mt-4'>
                <button
                  onClick={() => setShowDelete(false)}
                  className='px-4 py-2 bg-gray-200 rounded-lg font-Sora hover:bg-gray-300'
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // 🔥 call your delete logic here
                    setShowDelete(false);
                  }}
                  className='px-4 py-2 bg-red-500 text-white rounded-lg font-Sora hover:bg-red-600'
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Popup Camera Form */}
        {isCameraOpen && (
          <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50'>
            <div className='bg-white rounded-xl shadow-lg p-6 w-96 relative'>
              {/* Close Button */}
              <button
                onClick={() => setIsCameraOpen(false)}
                className='absolute top-3 right-3 text-gray-600 hover:text-gray-800'
              >
                ✕
              </button>

              <h2 className='text-lg font-bold mb-4'>Take a Photo</h2>

              {/* Webcam Preview */}
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat='image/png'
                videoConstraints={videoConstraints}
                className='w-full rounded-lg shadow'
              />

              {/* Capture Button */}
              <button
                onClick={() => capture(webcamRef)}
                className='mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700'
              >
                Take Photo
              </button>

              {/* Success Message */}
              {successMsg && (
                <p className='mt-3 text-green-600 text-center'>{successMsg}</p>
              )}
            </div>
          </div>
        )}

        {/* Show captured Base64 */}
        {imageBase64 && (
          <div className='mt-4 space-y-2'>
            <p className='font-medium text-sm'>Captured Image:</p>
            <img
              src={imageBase64}
              alt='Captured'
              className='w-32 rounded-lg shadow-md'
            />
            <textarea
              className='w-full p-2 text-xs border rounded'
              rows='3'
              readOnly
              value={imageBase64}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Employees;
