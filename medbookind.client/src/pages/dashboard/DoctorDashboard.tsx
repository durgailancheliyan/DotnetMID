import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, Activity, FileText } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

// Mock data
const todayAppointments = [
  {
    id: 1,
    patient: 'John Doe',
    time: '9:00 AM',
    type: 'Consultation',
    status: 'checked-in',
  },
  {
    id: 2,
    patient: 'Mary Johnson',
    time: '10:30 AM',
    type: 'Follow-up',
    status: 'scheduled',
  },
  {
    id: 3,
    patient: 'Robert Smith',
    time: '11:45 AM',
    type: 'Check-up',
    status: 'scheduled',
  },
  {
    id: 4,
    patient: 'Patricia Williams',
    time: '2:15 PM',
    type: 'Consultation',
    status: 'scheduled',
  },
  {
    id: 5,
    patient: 'Michael Brown',
    time: '3:30 PM',
    type: 'Follow-up',
    status: 'scheduled',
  },
];

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <header className="bg-white shadow-sm rounded-lg p-4 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">
              Welcome back, {user?.firstName}! Here's your schedule for today.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              to="/doctor-schedule"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Manage Schedule
            </Link>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Today's Appointments
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{todayAppointments.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/appointments" className="font-medium text-cyan-600 hover:text-cyan-500">
                View all
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Patients
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">128</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-cyan-600 hover:text-cyan-500">
                View patients
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Consultations This Week
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">32</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-cyan-600 hover:text-cyan-500">
                View analytics
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Pending Reports
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">7</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-cyan-600 hover:text-cyan-500">
                Complete reports
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Today's Schedule
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <ul className="divide-y divide-gray-200">
          {todayAppointments.map((appointment) => (
            <li key={appointment.id} className="relative hover:bg-gray-50">
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="mr-4 flex-shrink-0">
                      <Users className="h-6 w-6 text-cyan-600" />
                    </div>
                    <p className="text-sm font-medium text-cyan-600 truncate">
                      {appointment.patient}
                    </p>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex">
                    <p className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      appointment.status === 'checked-in'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {appointment.status === 'checked-in' ? 'Checked In' : 'Scheduled'}
                    </p>
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                      {appointment.type}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                    <Clock className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                    <p>{appointment.time}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <button className="text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Options</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Recent Patient Notes
            </h3>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <ul className="space-y-4">
              <li className="bg-gray-50 p-4 rounded-md">
                <div className="flex justify-between">
                  <h4 className="text-sm font-medium text-gray-900">John Doe</h4>
                  <span className="text-xs text-gray-500">Today, 9:15 AM</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  Patient reported improvement in symptoms. Reduced dosage of medication from 20mg to 10mg. Follow-up scheduled in 2 weeks.
                </p>
              </li>
              <li className="bg-gray-50 p-4 rounded-md">
                <div className="flex justify-between">
                  <h4 className="text-sm font-medium text-gray-900">Mary Johnson</h4>
                  <span className="text-xs text-gray-500">Yesterday, 2:30 PM</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  Blood pressure readings are still elevated. Increased medication and requested additional tests. Patient to monitor BP daily and report.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Upcoming Leave
            </h3>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="bg-yellow-50 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Calendar className="h-5 w-5 text-yellow-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">
                    You have upcoming time off
                  </h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>You are scheduled to be out of office from June 15, 2025 to June 20, 2025.</p>
                  </div>
                  <div className="mt-4">
                    <div className="flex -space-x-1">
                      <p className="text-sm text-yellow-700">All appointments during this period will be rescheduled or reassigned.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <button type="button" className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
                Request Time Off
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;