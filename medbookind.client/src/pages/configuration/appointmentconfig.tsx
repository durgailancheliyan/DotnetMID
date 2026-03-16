import React, { useState } from "react";
import { CheckCircle, Circle } from "lucide-react";

const defaultConfig = {
  allowOnlineBooking: true,
  requireReason: true,
  allowRecurring: false,
  sendReminders: true,
  allowCancellation: true,
  showDoctorName: true,
  requirePatientNotes: false,
};

const fieldDescriptions: { [key: string]: string } = {
  allowOnlineBooking: "Allow patients to book appointments online",
  requireReason: "Require reason for appointment",
  allowRecurring: "Allow recurring appointments",
  sendReminders: "Send appointment reminders to patients",
  allowCancellation: "Allow patients to cancel appointments",
  showDoctorName: "Show doctor name in appointment details",
  requirePatientNotes: "Require patient notes during booking",
};

const AppointmentConfig: React.FC = () => {
  const [config, setConfig] = useState(defaultConfig);
  const [saving, setSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    // TODO: Replace with API call to save config for the current practice
    await new Promise((res) => setTimeout(res, 800));
    setSaving(false);
    alert("Appointment configuration saved!");
  };

  return (
    <div className="max-w-12xl mx-auto pt-6">
      <h2 className="text-2xl font-bold mb-2 text-blue-800 flex items-center gap-2">
        <CalendarIcon className="w-6 h-6 text-blue-500" />
        Practice Appointment Settings
      </h2>
      <p className="mb-6 text-gray-600">
        Configure appointment options for your practice. These settings control how appointments are booked and managed.
      </p>
      <form>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {Object.entries(defaultConfig).map(([key, _]) => (
            <label
              key={key}
              className={`flex items-center gap-3 p-3 rounded-lg border transition 
                ${config[key as keyof typeof config]
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-white"} 
                hover:shadow-md cursor-pointer`}
            >
              <input
                type="checkbox"
                name={key}
                checked={config[key as keyof typeof config]}
                onChange={handleChange}
                className="hidden"
                aria-label={fieldDescriptions[key]}
              />
              <span>
                {config[key as keyof typeof config] ? (
                  <CheckCircle className="text-blue-600 w-5 h-5" />
                ) : (
                  <Circle className="text-gray-400 w-5 h-5" />
                )}
              </span>
              <span className="font-medium text-gray-800">
                {key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
              </span>
              <span className="text-xs text-gray-500 ml-2">{fieldDescriptions[key]}</span>
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className={`w-full py-3 rounded-lg font-semibold text-white transition 
            ${saving ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow"}`}
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
};

// Simple Calendar icon for the header
function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" {...props}>
      <rect x={3} y={5} width={18} height={16} rx={3} stroke="currentColor" strokeWidth={2} />
      <path d="M16 3v4M8 3v4M3 9h18" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}

export default AppointmentConfig;