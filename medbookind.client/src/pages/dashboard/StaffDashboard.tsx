import React from 'react';

const StaffDashboard: React.FC = () => {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Staff Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-2">Appointments</h2>
                    <p className="text-gray-600">Manage patient appointments</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-2">Patients</h2>
                    <p className="text-gray-600">View and manage patient records</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-2">Schedule</h2>
                    <p className="text-gray-600">View and manage schedule</p>
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard; 