import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
const Section2 = () => {
  const options = {
    chart: {
      type: 'column',
      backgroundColor: 'transparent',
      height: 300,
    },
    title: {
      text: null, // No title inside chart
    },
    xAxis: {
      categories: ['29', '30', '01', '02', '02', '02', '02', '02'],
      lineWidth: 0,
      tickLength: 0,
      labels: {
        style: {
          color: '#7d7d7d',
          fontSize: '12px',
        },
      },
    },
    yAxis: {
      visible: false, // hide y axis
    },
    tooltip: {
      backgroundColor: 'yellow',
      borderWidth: 0,
      borderRadius: 4,
      style: {
        color: 'black',
        fontWeight: 'bold',
      },
      formatter: function () {
        return `${this.y} min`;
      },
    },
    plotOptions: {
      column: {
        borderRadius: 3,
        pointPadding: 0.2,
        groupPadding: 0.1,
      },
      series: {
        pointWidth: 10, // slim bars
      },
    },
    legend: { enabled: false },
    series: [
      {
        data: [15, 9, 6, 12, 7, 4, 10, 11],
        color: '#00D1C1', // green bars
      },
      {
        data: [25, 18, 12, 6, 20, 10, 17, 16],
        color: '#1976D2', // blue bars
      },
    ],
  };

  return (
    <section className='py-6 space-x-5'>
      <div className='grid grid-cols-3 '>
        <div className='col-span-2'>
          <div className='bg-white shadow rounded-lg p-4 flex flex-col space-y-4 '>
            <div className='space-x-1'>
              <h2 className='text-blue-600 text-2xl font-bold'>
                Attendance List
              </h2>
            </div>

            <div className='overflow-x-auto'>
              <table className='min-w-full border border-gray-300 rounded-lg'>
                <thead className='bg-gray-100'>
                  <tr>
                    <th className='px-4 py-2 text-left text-sm font-bold text-gray-600 border-b'>
                      S.No
                    </th>
                    <th className='px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b'>
                      Date
                    </th>
                    <th className='px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b'>
                      Punch In
                    </th>
                    <th className='px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b'>
                      Punch Out
                    </th>
                    <th className='px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b'>
                      Production
                    </th>
                    <th className='px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b'>
                      Break
                    </th>
                    <th className='px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b'>
                      Overtime
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className='hover:bg-gray-50'>
                    <td className='px-4 py-2 text-sm font-bold text-gray-700 border-b'>
                      1
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      19 Feb 2019
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      10AM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      7PM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      9hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      2hrs
                    </td>
                  </tr>
                  <tr className='hover:bg-gray-50'>
                    <td className='px-4 py-2 text-sm font-bold text-gray-700 border-b'>
                      2
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      20 Feb 2019
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      10AM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      7PM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      9hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      0hrs
                    </td>
                  </tr>
                  <tr className='hover:bg-gray-50'>
                    <td className='px-4 py-2 text-sm font-bold text-gray-700 border-b'>
                      3
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      21 Feb 2019
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      10AM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      7PM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      9hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      0hrs
                    </td>
                  </tr>
                  <tr className='hover:bg-gray-50'>
                    <td className='px-4 py-2 text-sm font-bold text-gray-700 border-b'>
                      4
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      22 Feb 2019
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      10AM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      7PM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      9hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                  </tr>
                  <tr className='hover:bg-gray-50'>
                    <td className='px-4 py-2 text-sm font-bold text-gray-700 border-b'>
                      5
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      23 Feb 2019
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      10AM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      7PM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      9hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      3hrs
                    </td>
                  </tr>
                  <tr className='hover:bg-gray-50'>
                    <td className='px-4 py-2 text-sm font-bold text-gray-700 border-b'>
                      6
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      23 Feb 2019
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      10AM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      7PM
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      9hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      1hrs
                    </td>
                    <td className='px-4 py-2 text-sm text-gray-700 border-b'>
                      0hrs
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className='bg-white shadow rounded-lg p-4 ml-5 flex flex-col space-y-6'>
          <div className='space-x-1'>
            <h2 className='text-blue-600 text-2xl font-bold'>Daily Records </h2>
          </div>
          {/* Chart */}
          <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
      </div>
    </section>
  );
};

export default Section2;
