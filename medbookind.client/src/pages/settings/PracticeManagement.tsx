import React, { useState } from 'react';
import { Building2, MapPin, Users, Mail, Phone, Globe } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface PracticeDetails {
  name: string;
  type: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
}

interface Location {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  phone: string;
}

const PracticeManagement: React.FC = () => {
  const { user } = useAuth();
  const [practiceDetails, setPracticeDetails] = useState<PracticeDetails>({
    name: user?.practice?.name || '',
    type: '',
    description: '',
    address: user?.practice?.address || '',
    phone: user?.practice?.phone || '',
    email: user?.practice?.email || '',
    website: ''
  });

  const [locations, setLocations] = useState<Location[]>([
    {
      id: 1,
      name: 'Main Office',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      phone: ''
    }
  ]);

  const handlePracticeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPracticeDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLocationChange = (id: number, field: keyof Location, value: string) => {
    setLocations(prev => prev.map(loc => 
      loc.id === id ? { ...loc, [field]: value } : loc
    ));
  };

  const addLocation = () => {
    setLocations(prev => [...prev, {
      id: prev.length + 1,
      name: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      phone: ''
    }]);
  };

  const removeLocation = (id: number) => {
    setLocations(prev => prev.filter(loc => loc.id !== id));
  };

  const handleSave = async () => {
    try {
      // TODO: Implement API call to save practice details
      alert('Practice details saved successfully!');
    } catch (error) {
      console.error('Error saving practice details:', error);
      alert('Failed to save practice details. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <header className="bg-white shadow-sm rounded-lg p-4 sm:p-6">
        <h1 className="text-2xl font-bold text-gray-900">Practice Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your practice details and locations
        </p>
      </header>

      {/* Practice Details Section */}
      <div className="bg-white shadow-sm rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-lg font-medium text-gray-900 flex items-center">
            <Building2 className="h-5 w-5 mr-2 text-gray-400" />
            Practice Details
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Practice Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={practiceDetails.name}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                Practice Type
              </label>
              <select
                id="type"
                name="type"
                value={practiceDetails.type}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              >
                <option value="">Select type</option>
                <option value="clinic">Clinic</option>
                <option value="hospital">Hospital</option>
                <option value="specialist">Specialist Practice</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                value={practiceDetails.description}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              />
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                type="text"
                name="address"
                id="address"
                value={practiceDetails.address}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={practiceDetails.phone}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={practiceDetails.email}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="website" className="block text-sm font-medium text-gray-700">
                Website
              </label>
              <input
                type="url"
                name="website"
                id="website"
                value={practiceDetails.website}
                onChange={handlePracticeChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Locations Section */}
      <div className="bg-white shadow-sm rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900 flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-gray-400" />
              Locations
            </h2>
            <button
              onClick={addLocation}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
            >
              Add Location
            </button>
          </div>

          <div className="mt-6 space-y-6">
            {locations.map((location) => (
              <div key={location.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Location {location.id}</h3>
                  {locations.length > 1 && (
                    <button
                      onClick={() => removeLocation(location.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  <div className="sm:col-span-3">
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                      type="text"
                      value={location.name}
                      onChange={(e) => handleLocationChange(location.id, 'name', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <input
                      type="text"
                      value={location.address}
                      onChange={(e) => handleLocationChange(location.id, 'address', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <input
                      type="text"
                      value={location.city}
                      onChange={(e) => handleLocationChange(location.id, 'city', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">State</label>
                    <input
                      type="text"
                      value={location.state}
                      onChange={(e) => handleLocationChange(location.id, 'state', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Postal Code</label>
                    <input
                      type="text"
                      value={location.postalCode}
                      onChange={(e) => handleLocationChange(location.id, 'postalCode', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input
                      type="tel"
                      value={location.phone}
                      onChange={(e) => handleLocationChange(location.id, 'phone', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default PracticeManagement; 