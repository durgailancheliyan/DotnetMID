import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User, FileText, PlusCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

// Mock data
const upcomingAppointments = [
  {
    id: 1,
    doctor: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-20',
    time: '10:30 AM',
    status: 'confirmed',
  },
  {
    id: 2,
    doctor: 'Dr. Michael Chen',
    specialty: 'Neurology',
    date: '2025-05-28',
    time: '2:15 PM',
    status: 'pending',
  },
];

const recentMedicalRecords = [
  {
    id: 1,
    type: 'Lab Results',
    description: 'Complete Blood Count',
    date: '2025-04-15',
    doctor: 'Dr. Sarah Johnson',
  },
  {
    id: 2,
    type: 'Prescription',
    description: 'Atorvastatin 20mg',
    date: '2025-04-15',
    doctor: 'Dr. Sarah Johnson',
  },
  {
    id: 3,
    type: 'Medical Report',
    description: 'Annual Checkup Report',
    date: '2025-04-15',
    doctor: 'Dr. Sarah Johnson',
  },
];

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <header className="bg-white shadow-sm rounded-lg p-4 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">
              Welcome back, {user?.firstName}! Here's an overview of your appointments and medical records.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              to="/book-appointment"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
            >
              <PlusCircle className="h-5 w-5 mr-2" />
              Book Appointment
            </Link>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Upcoming Appointments
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{upcomingAppointments.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/appointments" className="font-medium text-cyan-600 hover:text-cyan-500">
                View all appointments
              </Link>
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
                    Medical Records
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{recentMedicalRecords.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/patient-profile" className="font-medium text-cyan-600 hover:text-cyan-500">
                View medical history
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                <User className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Profile Completion
                  </dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">80%</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-cyan-600 hover:text-cyan-500">
                Complete your profile
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Upcoming Appointments
          </h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((appointment) => (
              <li key={appointment.id}>
                <div className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="mr-4 flex-shrink-0">
                        <User className="h-6 w-6 text-cyan-600" />
                      </div>
                      <p className="text-sm font-medium text-cyan-600 truncate">
                        {appointment.doctor}
                      </p>
                    </div>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        appointment.status === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        {appointment.specialty}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                      <p>
                        {new Date(appointment.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                      <Clock className="flex-shrink-0 mx-1.5 h-4 w-4 text-gray-400" />
                      <p>{appointment.time}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li>
              <div className="px-4 py-5 text-center text-sm text-gray-500">
                No upcoming appointments found. <Link to="/book-appointment" className="text-cyan-600 hover:text-cyan-500">Book an appointment</Link>
              </div>
            </li>
          )}
        </ul>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Recent Medical Records
          </h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {recentMedicalRecords.map((record) => (
            <li key={record.id}>
              <a href="#" className="block hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-cyan-600 truncate">
                      {record.type}
                    </p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                        {new Date(record.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        {record.description}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <User className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                      <p>{record.doctor}</p>
                    </div>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PatientDashboard;