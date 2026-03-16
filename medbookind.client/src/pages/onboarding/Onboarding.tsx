import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MapPin, Users, CreditCard, CheckCircle2, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { onboardingService} from '../../services/onboarding.service';
import { OnboardingRequest, LocationRequest, PracticeRoleRequest, UserRequest, OnboardingResponse } from '@/interfaces';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth.service';

type Tab = 'practice' | 'locations' | 'users' | 'subscription' | 'practiceRoles';

const Onboarding: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('practice');
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<string>('');
  const [savedData, setSavedData] = useState<OnboardingResponse | null>(null);
  const [formData, setFormData] = useState<OnboardingRequest>({
    practice: {
      name: '',
      type: '',
      description: '',
      address: '',
      email: '',
      phone: '',
      website: '',
      logo: null // <-- allow null or File
    },
    locations: [{
      id: null,
      name: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      phone: '',
      practiceId: '', // You can set this later if needed
    }],
    practiceRoles: [],
    additionalUsers: [],
    subscriptionPlan: 'Basic',
    adminPrimaryLocationId: undefined
  });
  const [errors, setErrors] = useState<Partial<Record<keyof OnboardingRequest, string>>>({});
  const navigate = useNavigate();
  const { user, isOnboarded } = useAuth();
  const [loading, setLoading] = useState(true);

  // Move fetchSavedData to component scope so it can be used elsewhere
  const fetchSavedData = async () => {
    try {
      if (!user?.id) return; // Ensure user ID is available
      setLoading(true);
      const data = await onboardingService.getOnboardingData(user?.id);
      if (data) {
        setSavedData(data);
        setFormData({
          practice: data.practice || formData.practice,
          locations: data.locations || formData.locations,
          additionalUsers: data.additionalUsers || formData.additionalUsers,
          practiceRoles: data.practiceRoles || formData.practiceRoles,
          subscriptionPlan: data.subscriptionPlan || formData.subscriptionPlan,
          adminPrimaryLocationId: data.adminPrimaryLocationId
        });
      }
    } catch (error) {
      console.error('Failed to fetch saved onboarding data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedData();
  }, [user?.id]);

  useEffect(() => {
    const checkAuth = async () => {
      if (!authService.isAuthenticated()) {
        navigate('/auth');
        return;
      }
      if (isOnboarded) {
        navigate('/dashboard');
        return;
      }
      setLoading(false);
    };
    checkAuth();
  }, [user, isOnboarded, navigate]);

  const tabs = [
    { id: 'practice', label: 'Practice Details', icon: Building2 },
    { id: 'locations', label: 'Locations', icon: MapPin },
    { id: 'practiceRoles', label: 'Practice Roles', icon: Users }, // <-- Add this
    { id: 'users', label: 'App Users', icon: Users },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
  ];

  const validateStep = (): boolean => {
    const newErrors: Partial<Record<keyof OnboardingRequest, string>> = {};
    switch (activeTab) {
      case 'practice':
        if (!formData.practice.name) newErrors.practice = 'Practice name is required';
        if (!formData.practice.type) newErrors.practice = 'Practice type is required';
        if (!formData.practice.email) newErrors.practice = 'Practice email is required';
        if (!formData.practice.phone) newErrors.practice = 'Practice phone is required';
        if (!formData.practice.address) newErrors.practice = 'Practice address is required';
        break;
      case 'locations':
        if (formData.locations.some(loc => !loc.name || !loc.address)) {
          newErrors.locations = 'Location name and address are required';
        }
        break;
      case 'users':
        if (formData.additionalUsers.some(user => !user.firstName || !user.lastName || !user.email)) {
          newErrors.additionalUsers = 'Name and email are required for all users';
        }
        break;
      case 'subscription':
        if (!formData.subscriptionPlan) newErrors.subscriptionPlan = 'Please select a subscription plan';
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Add a helper to save the current tab's form
  const saveCurrentTab = async () => {
    switch (activeTab) {
      case 'practice':
        await handleSavePractice();
        break;
      case 'locations':
        await handleSaveLocations();
        break;
      case 'users':
        await handleSaveUsers();
        break;
      case 'practiceRoles':
        await handleSavePracticeRoles();
        break;
      // Add more cases if needed
    }
  };

  const handleNext = async () => {
    if (validateStep()) {
      setIsSubmitting(true);
      await saveCurrentTab();
      setIsSubmitting(false);
      setStep(step + 1);
      setActiveTab(tabs[step].id as Tab);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setActiveTab(tabs[step - 2].id as Tab);
  };

  const handleInputChange = (
    section: keyof OnboardingRequest | 'Practice' | 'Locations' | 'AdditionalUsers' | 'SubscriptionPlan',
    field: string,
    value: string,
    index?: number
  ) => {
    if (section === 'Practice') {
      setFormData((prev: OnboardingRequest) => ({
        ...prev,
        practice: { ...prev.practice, [field]: value }
      }));
    } else if (section === 'Locations') {
      setFormData((prev: OnboardingRequest) => ({
        ...prev,
        locations: prev.locations.map((loc: LocationRequest, i: number) =>
          i === index ? { ...loc, [field]: value } : loc
        )
      }));
    } else if (section === 'AdditionalUsers') {
      setFormData((prev: OnboardingRequest) => ({
        ...prev,
        additionalUsers: prev.additionalUsers.map((user: UserRequest, i: number) =>
          i === index ? { ...user, [field]: value } : user
        )
      }));
    } else if (section === 'SubscriptionPlan') {
      setFormData((prev: OnboardingRequest) => ({
        ...prev,
        subscriptionPlan: value
      }));
    }
  };

  const addLocation = () => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      locations: [
        ...prev.locations,
        {
          name: '',
          address: '',
          city: '',
          state: '',
          postalCode: '',
          phone: '',
          practiceId: savedData?.practice?.id || '',
        }
      ]
    }));
  };

  const removeLocation = (index: number) => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      locations: prev.locations.filter((_: LocationRequest, i: number) => i !== index)
    }));
  };

  const addUser = () => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      additionalUsers: [
        ...prev.additionalUsers,
        {
          id: null,
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          role: '',
          locationId: '',
          practiceId: savedData?.practice?.id || '',
        }
      ]
    }));
  };

  const removeUser = (index: number) => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      additionalUsers: prev.additionalUsers.filter((_: UserRequest, i: number) => i !== index)
    }));
  };

  const addPracticeRole = () => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      practiceRoles: [
        ...prev.practiceRoles,
        {
          id: null,
          name: '',
          practiceId: savedData?.practice?.id || '',
        }
      ]
    }));
  };

  const removePracticeRole = (index: number) => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      practiceRoles: prev.practiceRoles.filter((_, i) => i !== index)
    }));
  };

  const handlePracticeRoleChange = (index: number, field: string, value: string) => {
    setFormData((prev: OnboardingRequest) => ({
      ...prev,
      practiceRoles: prev.practiceRoles.map((role, i) =>
        i === index ? { ...role, [field]: value } : role
      )
    }));
  };

  const handleSavePractice = async () => {
    try {
      alert('Submitting practice form data...');
      setIsSubmitting(true);
      const practiceRes = await onboardingService.savePracticeSection(formData.practice);
      setSavedData((prev) => ({
        ...prev,
        practice: practiceRes,
        locations: prev?.locations ?? [],
        additionalUsers: prev?.additionalUsers ?? [],
        practiceRoles: prev?.practiceRoles ?? [],
        subscriptionPlan: prev?.subscriptionPlan ?? '',
        adminPrimaryLocationId: prev?.adminPrimaryLocationId ?? undefined
      }));
      await fetchSavedData();
      setApiStatus('Practice details saved!');
    } catch (error: any) {
      setError(error.message || 'Failed to save practice details');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveLocations = async () => {
    try {
      setIsSubmitting(true);
      formData.locations.forEach(ele => {
        ele.practiceId = savedData?.practice?.id || '';
      });
      console.log('locations:', formData.locations);
      const locationRes = await onboardingService.saveLocationsSection(formData.locations);
      setSavedData((prev) => ({
              ...prev,
              locations: locationRes,
              practice: prev?.practice ?? ({} as OnboardingResponse['practice']),
              additionalUsers: prev?.additionalUsers ?? [],
              practiceRoles: prev?.practiceRoles ?? [],
              subscriptionPlan: prev?.subscriptionPlan ?? '',
              adminPrimaryLocationId: prev?.adminPrimaryLocationId ?? undefined
            }));
      await fetchSavedData();
      setApiStatus('Locations saved!');
    } catch (error: any) {
      setError(error.message || 'Failed to save locations');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveUsers = async () => {
    try {
      setIsSubmitting(true);
      const cleanedUsers = formData.additionalUsers.map(u => ({
        ...u,
        locationId: u.locationId || '',
        role: u.role || ''
      }));
      await onboardingService.saveUsersSection(cleanedUsers);
      await fetchSavedData();
      setApiStatus('Users saved!');
    } catch (error: any) {
      setError(error.message || 'Failed to save users');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSavePracticeRoles = async () => {
      try {
        setIsSubmitting(true);
        console.log('Saving practice roles:', formData.practiceRoles);
        if (formData.practiceRoles.length > 0){
          const rolesRes = await onboardingService.savePracticeRolesSection(formData.practiceRoles);
          setSavedData((prev) => ({
            ...prev,
            practiceRoles: rolesRes,
            practice: prev?.practice ?? ({} as OnboardingResponse['practice']),
            locations: prev?.locations ?? [],
            additionalUsers: prev?.additionalUsers ?? [],
            subscriptionPlan: prev?.subscriptionPlan ?? '',
            adminPrimaryLocationId: prev?.adminPrimaryLocationId ?? undefined
          }));
        }
        await fetchSavedData();
        setApiStatus('Practice roles saved!');
      } catch (error: any) {
        setError(error.message || 'Failed to save practice roles');
      } finally {
        setIsSubmitting(false);
      }
    };

  // Repeat for Users and Subscription...

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* API Status Display */}
          {apiStatus && (
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-blue-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-blue-700 whitespace-pre-line">{apiStatus}</p>
                </div>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 px-6 py-8 border-b border-gray-100">
            <div className="flex flex-col space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Practice Setup</h2>
              <div className="flex items-center justify-between">
            {tabs.map((tab, index) => (
                  <div key={tab.id} className="flex-1">
                    <button
                      // onClick={() => handleTabClick(index, tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        index < step
                          ? 'bg-green-50 text-green-600 shadow-sm'
                          : index === step - 1
                          ? 'bg-cyan-50 text-cyan-600 shadow-md'
                          : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm">
                        {index < step ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : (
                          <tab.icon className={`h-5 w-5 ${index === step - 1 ? 'text-cyan-500' : 'text-gray-400'}`} />
                        )}
                      </div>
                      <span className="text-sm font-medium">{tab.label}</span>
                    </button>
                    {index < tabs.length - 1 && (
                      <div className="hidden md:block w-full h-0.5 bg-gray-200 mt-4">
                        <div
                          className={`h-full transition-all duration-300 ${
                            index < step - 1 ? 'bg-green-500' : 'bg-gray-200'
                          }`}
                          style={{ width: index < step - 1 ? '100%' : '0%' }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
          </div>
        </div>

          <div className="px-6 py-8">
            {error && (
              <div className="mb-8 bg-red-50 border-l-4 border-red-400 p-4 rounded-xl">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-red-700">{error}</p>
                  </div>
                </div>
                      </div>
                    )}

            <form className="space-y-8">
              {/* Practice Details */}
              {activeTab === 'practice' && (
                <div className="space-y-6 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900">Practice Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Practice Name</label>
                        <input
                          type="text"
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                          placeholder="Enter practice name"
                          value={formData.practice.name}
                          onChange={(e) => handleInputChange('Practice', 'name', e.target.value)}
                        />
                      </div>
                      {/* Type */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Practice Type</label>
                        <select
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                          value={formData.practice.type}
                          onChange={(e) => handleInputChange('Practice', 'type', e.target.value)}
                        >
                        <option value="">Select a type</option>
                        <option value="Clinic">Clinic</option>
                          <option value="Hospital">Hospital</option>
                        <option value="Medical Center">Medical Center</option>
                        <option value="Specialty Practice">Specialty Practice</option>
                        </select>
                      </div>

                    <div className="md:col-span-2 space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                          rows={3}
                        placeholder="Enter practice description"
                          value={formData.practice.description}
                          onChange={(e) => handleInputChange('Practice', 'description', e.target.value)}
                        />
                      </div>

                    <div className="md:col-span-2 space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Address</label>
                        <input
                          type="text"
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter practice address"
                          value={formData.practice.address}
                          onChange={(e) => handleInputChange('Practice', 'address', e.target.value)}
                        />
                      </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Phone</label>
                        <input
                          type="tel"
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter practice phone"
                          value={formData.practice.phone}
                          onChange={(e) => handleInputChange('Practice', 'phone', e.target.value)}
                        />
                      </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                          type="email"
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter practice email"
                          value={formData.practice.email}
                          onChange={(e) => handleInputChange('Practice', 'email', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Website</label>
                        <input
                          type="url"
                        className="block w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="Enter website URL"
                          value={formData.practice.website}
                          onChange={(e) => handleInputChange('Practice', 'website', e.target.value)}
                        />
                      </div>

                      {/* Logo */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Logo</label>
                        <input
                          type="file"
                          accept="image/*"
                          className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-xl file:border-0
                            file:text-sm file:font-semibold
                            file:bg-cyan-50 file:text-cyan-700
                            hover:file:bg-cyan-100"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            setFormData((prev) => ({
                              ...prev,
                              practice: {
                                ...prev.practice,
                                logo: file
                              }
                            }));
                          }}
                        />
                        {formData.practice.logo && typeof formData.practice.logo !== 'string' && (
                          <div className="mt-2 text-xs text-gray-500">
                            Selected: {formData.practice.logo.name}
                          </div>
                        )}
                      </div>
                    </div>
                </div>
              )}

              {/* Locations */}
                {activeTab === 'locations' && (
                  <div className="space-y-6">
                  {formData.locations.map((location: any, index: number) => (
                    <div key={index} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-semibold text-gray-900">Location {index + 1}</h3>
                        {index > 0 && (
                          <button
                            type="button"
                            onClick={() => removeLocation(index)}
                            className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors duration-200"
                          >
                            Remove Location
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700">Name</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter location name"
                                value={location.name}
                                onChange={(e) => handleInputChange('Locations', 'name', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Address</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter location address"
                                value={location.address}
                                onChange={(e) => handleInputChange('Locations', 'address', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">City</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter city"
                                value={location.city}
                                onChange={(e) => handleInputChange('Locations', 'city', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">State</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter state"
                                value={location.state}
                                onChange={(e) => handleInputChange('Locations', 'state', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Postal Code</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter postal code"
                                value={location.postalCode}
                                onChange={(e) => handleInputChange('Locations', 'postalCode', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Phone</label>
                              <input
                                type="tel"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter location phone"
                                value={location.phone}
                                onChange={(e) => handleInputChange('Locations', 'phone', e.target.value, index)}
                              />
                            </div>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addLocation}
                    className="w-full flex justify-center items-center px-6 py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:text-gray-600 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200"
                      >
                    <MapPin className="h-5 w-5 mr-2" />
                        Add Another Location
                      </button>
                      <button
      type="button"
      onClick={handleSaveLocations}
      className="mt-4 px-6 py-3 rounded-xl bg-cyan-600 text-white font-medium"
      disabled={isSubmitting}
    >
      {isSubmitting ? 'Saving...' : 'Save Locations'}
    </button>
                  </div>
                )}

              {/* Users */}
                {activeTab === 'users' && (
                  <div className="space-y-6">
                  {formData.additionalUsers.map((user: UserRequest, index: number) => (
                    <div key={index} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-semibold text-gray-900">User {index + 1}</h3>
                        <button
                          type="button"
                          onClick={() => removeUser(index)}
                          className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors duration-200"
                        >
                          Remove User
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700">First Name</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter first name"
                                value={user.firstName}
                                onChange={(e) => handleInputChange('AdditionalUsers', 'firstName', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Last Name</label>
                              <input
                                type="text"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter last name"
                                value={user.lastName}
                                onChange={(e) => handleInputChange('AdditionalUsers', 'lastName', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Role</label>
                              <select
                                className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                                value={user.role || ''}
                                onChange={(e) => handleInputChange('AdditionalUsers', 'role', e.target.value, index)}
                              >
                                <option value="">Select Role</option>
                                {savedData?.practiceRoles?.map((role, idx) => (
                                  <option key={idx} value={role.id}>{role.name}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700">Location</label>
                              <select
                                className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                                value={user.locationId || ''}
                                onChange={(e) => handleInputChange('AdditionalUsers', 'locationId', e.target.value, index)}
                              >
                                <option value="">Select Location</option>
                                {savedData?.locations?.map((loc, idx) => (
                                  <option key={idx} value={loc.id}>{loc.name}</option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Email</label>
                              <input
                                type="email"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter user email"
                                value={user.email}
                            onChange={(e) => handleInputChange('AdditionalUsers', 'email', e.target.value, index)}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700">Phone</label>
                              <input
                                type="tel"
                            className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
                            placeholder="Enter user phone"
                                value={user.phone}
                            onChange={(e) => handleInputChange('AdditionalUsers', 'phone', e.target.value, index)}
                              />
                            </div>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addUser}
                    className="w-full flex justify-center items-center px-6 py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:text-gray-600 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200"
                      >
                    <Users className="h-5 w-5 mr-2" />
                        Add Another User
                      </button>
                      <button
      type="button"
      onClick={handleSaveUsers}
      className="mt-4 px-6 py-3 rounded-xl bg-cyan-600 text-white font-medium"
      disabled={isSubmitting}
    >
      {isSubmitting ? 'Saving...' : 'Save Users'}
    </button>
                  </div>
                )}

              {/* Practice Roles */}
                {activeTab === 'practiceRoles' && (
                  <div className="space-y-6">
    {formData.practiceRoles.map((role: PracticeRoleRequest, index: number) => (
      <div key={index} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Role {index + 1}</h3>
          {index > 0 && (
            <button
              type="button"
              onClick={() => removePracticeRole(index)}
              className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors duration-200"
            >
              Remove Role
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Role Name</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 border-gray-300"
              placeholder="Enter role name"
              value={role.name}
              onChange={(e) => handlePracticeRoleChange(index, 'name', e.target.value)}
            />
          </div>
        </div>
      </div>
    ))}
    <button
      type="button"
      onClick={addPracticeRole}
      className="w-full flex justify-center items-center px-6 py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:text-gray-600 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200"
    >
      Add Another Role
    </button>
    <button
      type="button"
      onClick={handleSavePracticeRoles}
      className="mt-4 px-6 py-3 rounded-xl bg-cyan-600 text-white font-medium"
      disabled={isSubmitting}
    >
      {isSubmitting ? 'Saving...' : 'Save Roles'}
    </button>
  </div>
)}

              {/* Subscription */}
                {activeTab === 'subscription' && (
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-8">Choose Your Plan</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['Basic', 'Professional', 'Enterprise'].map((plan) => (
                      <div
                        key={plan}
                        className={`relative rounded-2xl border p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                          formData.subscriptionPlan === plan
                            ? 'border-cyan-500 bg-cyan-50 shadow-md'
                            : 'border-gray-200 hover:border-cyan-300'
                        }`}
                        onClick={() => handleInputChange('SubscriptionPlan', '', plan)}
                      >
                        {formData.subscriptionPlan === plan && (
                          <div className="absolute top-4 right-4">
                            <CheckCircle2 className="h-6 w-6 text-cyan-500" />
                      </div>
                        )}
                        <h4 className="text-lg font-semibold text-gray-900">{plan}</h4>
                        <p className="mt-2 text-sm text-gray-500">
                          {plan === 'Basic' && 'Essential features for small practices'}
                          {plan === 'Professional' && 'Advanced features for growing practices'}
                          {plan === 'Enterprise' && 'Complete solution for large organizations'}
                        </p>
                      </div>
                    ))}
                  </div>
                  </div>
                )}

              <div className="mt-8 flex justify-between">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center px-6 py-3 border border-gray-300 textBase font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200"
                  >
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Back
                  </button>
                )}
                {step < tabs.length ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center px-6 py-3 border border-transparent textBase font-medium rounded-xl text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200"
                    disabled={isSubmitting}
                  >
                    Save and Continue
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    onClick={() => navigate('/admin/dashboard')}
                    className="inline-flex items-center px-6 py-3 border border-transparent textBase font-medium rounded-xl text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50 transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </div>
                    ) : (
                      'Complete Setup'
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;