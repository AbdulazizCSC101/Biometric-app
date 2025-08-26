import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Clock } from 'lucide-react';

const Section = () => {
  // Donut chart options
  const options = {
    chart: {
      type: 'pie',
      height: 170,
      backgroundColor: 'transparent',
    },
    title: {
      text: '3.45 hrs',
      align: 'center',
      verticalAlign: 'middle',
      style: { fontSize: '20px', fontWeight: 'bold' },
    },
    tooltip: { enabled: false },
    plotOptions: {
      pie: {
        dataLabels: { enabled: false },
        startAngle: 0,
        endAngle: 360,
        center: ['50%', '50%'],
        size: '100%',
      },
    },
    series: [
      {
        innerSize: '70%', // makes it donut
        data: [
          { y: 3.45, color: '#2563eb' }, // Blue progress
          { y: 8 - 3.45, color: '#e5e7eb' }, // Grey remaining
        ],
      },
    ],
    credits: { enabled: false },
  };

  const activities = [
    { label: 'Punch In at', time: '10.00 AM' },
    { label: 'Punch Out at', time: '11.00 AM' },
    { label: 'Punch In at', time: '11.30 AM' },
    { label: 'Punch Out at', time: '01.30 AM' },
    { label: 'Punch In at', time: '02.30 AM' },
    { label: 'Punch In at', time: '04.15 AM' },
    { label: 'Punch Out at', time: '07.00 AM' },
  ];

  return (
    <section className='space-y-4 py-4 px-6 md:px-12'>
      {/* Header */}
      <div className='mb-6'>
        <h1 className='font-bold text-lg font-sans'>Attendance</h1>
        <p className='font-medium font-sans'>
          Dashboard
          <span className='font-sans text-gray-400'> / Attendance</span>
        </p>
      </div>

      <div className='grid grid-cols-3 space-x-6 gap-3'>
        {/* Grid 1: Donut chart */}
        <div className='bg-white shadow rounded-lg p-4 flex flex-col space-y-4 '>
          <div className='space-x-1'>
            <h2 className='text-blue-600 text-2xl font-bold'>
              Timesheet
              <span className='text-sm text-gray-500 pl-5'>11 Mar 2019</span>
            </h2>
          </div>

          <div className='rounded-lg shadow border px-2 py-2 flex flex-col '>
            <h4 className='text-sm font-sans font-semibold'>Punch in at</h4>
            <h5 className='text-xs font-sans font-medium text-gray-400'>
              wed, 11th Mar 2019 10:00AM
            </h5>
          </div>
          <div className='flex items-center justify-center'>
            <HighchartsReact highcharts={Highcharts} options={options} />
          </div>

          <div className='flex justify-center'>
            <button className='rounded-lg p-2 shadow bg-green-400 w-32'>
              <span className='text-white text-center'>Punch Out</span>
            </button>
          </div>

          <div className='flex items-center justify-center space-x-20'>
            {/* Break */}
            <div className='flex flex-col items-center'>
              <h4 className='text-sm font-semibold'>Break</h4>
              <p className='text-xs text-gray-500'>1.2hrs</p>
            </div>

            {/* Divider */}
            <div className='w-px h-8 bg-gray-300'></div>

            {/* Overtime */}
            <div className='flex flex-col items-center'>
              <h4 className='text-sm font-semibold'>Overtime</h4>
              <p className='text-xs text-gray-500'>3hrs</p>
            </div>
          </div>
        </div>

        {/* Grid 2 */}
        <div className='bg-white shadow rounded-lg p-4 flex flex-col space-y-4 '>
          <div className='space-x-1'>
            <h2 className='text-blue-600 text-2xl font-bold'>Statistics</h2>
          </div>
          {/* Progress Bars */}
          <div className='space-y-3 '>
            {/* Progress 1 */}
            <div className='px-3 py-3 border rounded-lg shadow-sm'>
              <div className='flex justify-between text-sm font-medium text-gray-700 mb-1'>
                <span className='font-bold'>Today</span>
                <span className='font-bold text-black'>
                  3.45/
                  <span className='text-gray-400 text-sm'>8hrs</span>
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div
                  className='bg-green-300 h-2 rounded-full'
                  style={{ width: '45%' }}
                ></div>
              </div>
            </div>

            {/* Progress 2 */}
            <div className='px-3 py-3 border rounded-lg shadow-sm'>
              <div className='flex justify-between text-sm font-medium text-gray-700 mb-1'>
                <span className='font-bold'>This Week</span>
                <span className='font-bold text-black'>
                  28/40
                  <span className='text-gray-400 text-sm'>hrs</span>
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div
                  className='bg-red-400 h-2 rounded-full'
                  style={{ width: '35%' }}
                ></div>
              </div>
            </div>
            {/* Progress 3 */}
            <div className='px-3 py-3 border rounded-lg shadow-sm'>
              <div className='flex justify-between text-sm font-medium text-gray-700 mb-1'>
                <span className='font-bold'>This Month</span>
                <span className='font-bold text-black'>
                  90/160
                  <span className='text-gray-400 text-sm'>hrs</span>
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div
                  className='bg-orange-400 h-2 rounded-full'
                  style={{ width: '75%' }}
                ></div>
              </div>
            </div>
            {/* Progress 4 */}
            <div className='px-3 py-3 border rounded-lg shadow-sm'>
              <div className='flex justify-between text-sm font-medium text-gray-700 mb-1'>
                <span className='font-bold'>Remaining</span>
                <span className='font-bold text-black'>
                  90/160
                  <span className='text-gray-400 text-sm'>hrs</span>
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div
                  className='bg-blue-500 h-2 rounded-full'
                  style={{ width: '75%' }}
                ></div>
              </div>
            </div>
            {/* Progress 5 */}
            <div className='px-3 py-3 border rounded-lg shadow-sm'>
              <div className='flex justify-between text-sm font-medium text-gray-700 mb-1'>
                <span className='font-bold'>Overtime</span>
                <span className='font-bold text-black'>
                  5<span className='text-gray-400 text-sm'>hrs</span>
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div
                  className='bg-yellow-300 h-2 rounded-full'
                  style={{ width: '20%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid 3 */}
        <div className='bg-white shadow rounded-lg p-4 flex flex-col space-y-6'>
          <div className='space-x-1'>
            <h2 className='text-blue-600 text-2xl font-bold'>Today Activity</h2>
          </div>

          <div className='relative'>
            {/* Vertical line */}
            <div className='absolute left-2 top-3 bottom-0 w-px bg-gray-300'></div>

            <div className='space-y-3 ml-6'>
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className='relative flex items-start space-x-3'
                >
                  {/* Circle indicator */}
                  <div className='absolute -left-6 w-4 h-4 border-2 border-green-400 rounded-full bg-white'></div>

                  {/* Content */}
                  <div>
                    <p className='font-semibold text-gray-800'>
                      {activity.label}
                    </p>
                    <div className='flex items-center text-gray-500 text-sm'>
                      <Clock size={14} className='mr-1' />
                      {activity.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section;
