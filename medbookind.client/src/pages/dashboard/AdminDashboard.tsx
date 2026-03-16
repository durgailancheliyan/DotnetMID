import React from 'react';
import { Users, Activity, DollarSign, Building, ChevronUp, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const statistics = [
    {
      name: 'Total Patients',
      value: '2,536',
      change: '+12.3%',
      increasing: true,
      icon: <Users className="h-6 w-6 text-white" />,
    },
    {
      name: 'Monthly Consultations',
      value: '1,254',
      change: '+5.4%',
      increasing: true,
      icon: <Activity className="h-6 w-6 text-white" />,
    },
    {
      name: 'Monthly Revenue',
      value: '$125,430',
      change: '+8.7%',
      increasing: true,
      icon: <DollarSign className="h-6 w-6 text-white" />,
    },
    {
      name: 'Bed Occupancy',
      value: '85%',
      change: '-2.3%',
      increasing: false,
      icon: <Building className="h-6 w-6 text-white" />,
    },
  ];

  const departments = [
    { name: 'Cardiology', doctors: 12, patients: 283, occupancy: 92 },
    { name: 'Neurology', doctors: 8, patients: 175, occupancy: 78 },
    { name: 'Orthopedics', doctors: 10, patients: 210, occupancy: 85 },
    { name: 'Pediatrics', doctors: 15, patients: 320, occupancy: 75 },
    { name: 'Oncology', doctors: 9, patients: 156, occupancy: 88 },
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'Staff Shortage',
      department: 'Emergency',
      message: 'Emergency department is understaffed for the night shift',
      time: '2 hours ago',
      priority: 'high',
    },
    {
      id: 2,
      type: 'Equipment Maintenance',
      department: 'Radiology',
      message: 'MRI machine scheduled for maintenance tomorrow from 10 AM to 2 PM',
      time: '5 hours ago',
      priority: 'medium',
    },
    {
      id: 3,
      type: 'Inventory Alert',
      department: 'Pharmacy',
      message: 'Low stock of critical medications including Epinephrine and Morphine',
      time: '8 hours ago',
      priority: 'high',
    },
  ];

  return (
    <div className="space-y-6">
      <header className="bg-white shadow-sm rounded-lg p-4 sm:p-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {user?.firstName + " " + user?.lastName }! Here's an overview of the hospital's performance.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statistics.map((stat, index) => (
          <div key={index} className="bg-white overflow-hidden shadow-sm rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-cyan-500 rounded-md p-3">
                  {stat.icon}
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-[13px] font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-[15px] font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className={`ml-2 flex items-baseline text-[13px] font-semibold ${
                        stat.increasing ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.increasing ? (
                          <ChevronUp className="self-center flex-shrink-0 h-4 w-4 text-green-500" />
                        ) : (
                          <ChevronDown className="self-center flex-shrink-0 h-4 w-4 text-red-500" />
                        )}
                        <span className="sr-only">
                          {stat.increasing ? 'Increased' : 'Decreased'} by
                        </span>
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Department Overview
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Doctors
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patients
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupancy
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {departments.map((department, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {department.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {department.doctors}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {department.patients}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-2">{department.occupancy}%</span>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div 
                            className={`h-2.5 rounded-full ${
                              department.occupancy > 90 
                                ? 'bg-red-500' 
                                : department.occupancy > 75 
                                  ? 'bg-yellow-500' 
                                  : 'bg-green-500'
                            }`} 
                            style={{ width: `${department.occupancy}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Recent Alerts
            </h3>
          </div>
          <ul className="divide-y divide-gray-200">
            {recentAlerts.map((alert) => (
              <li key={alert.id} className="hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`mr-3 flex-shrink-0 h-3 w-3 rounded-full ${
                        alert.priority === 'high' 
                          ? 'bg-red-500' 
                          : alert.priority === 'medium' 
                            ? 'bg-yellow-500' 
                            : 'bg-green-500'
                      }`}></div>
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {alert.type}
                      </p>
                    </div>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                        {alert.time}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm text-gray-600">{alert.message}</p>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <p className="flex items-center text-xs text-gray-500">
                      {alert.department} Department
                    </p>
                    <button className="text-xs font-medium text-cyan-600 hover:text-cyan-500">
                      View Details
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Hospital Performance (Last 30 Days)
          </h3>
        </div>
        <div className="p-4">
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Hospital statistics over time</p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="bg-gray-50 rounded-md p-4">
              <p className="text-sm font-medium text-gray-500">Average Wait Time</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">24 min</p>
              <div className="mt-1 text-xs text-green-500 flex items-center">
                <ChevronDown className="h-4 w-4 transform rotate-180" />
                <span>12% from last month</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-md p-4">
              <p className="text-sm font-medium text-gray-500">Patient Satisfaction</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">92%</p>
              <div className="mt-1 text-xs text-green-500 flex items-center">
                <ChevronUp className="h-4 w-4" />
                <span>3% from last month</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-md p-4">
              <p className="text-sm font-medium text-gray-500">Staff Utilization</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">87%</p>
              <div className="mt-1 text-xs text-red-500 flex items-center">
                <ChevronDown className="h-4 w-4" />
                <span>2% from last month</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;