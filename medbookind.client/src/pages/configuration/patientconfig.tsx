import React, { useState } from "react";
import { CheckCircle, Circle } from "lucide-react";

const defaultConfig = {
  weight: false,
  height: false,
  bloodGroup: false,
  allergies: false,
  emergencyContact: false,
  insuranceDetails: false,
  dateOfBirth: false,
  gender: false,
  address: false,
};

const fieldDescriptions: { [key: string]: string } = {
  weight: "Patient's weight (kg/lbs)",
  height: "Patient's height (cm/inch)",
  bloodGroup: "Blood group (A, B, AB, O, etc.)",
  allergies: "Known allergies",
  emergencyContact: "Emergency contact details",
  insuranceDetails: "Insurance provider and policy",
  dateOfBirth: "Date of birth",
  gender: "Gender identity",
  address: "Residential address",
};

const PatientConfig: React.FC = () => {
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
    alert("Patient configuration saved!");
  };

  return (
    <div className="max-w-12xl mx-auto pt-6">
      <h2 className="text-2xl font-bold mb-2 text-blue-800 flex items-center gap-2">
        <UsersIcon className="w-6 h-6 text-blue-500" />
        Practice Patient Settings
      </h2>
      <p className="mb-6 text-gray-600">
        Select which patient information is required for your practice. These
        settings will determine the fields shown when registering new patients.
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
                {key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (str) => str.toUpperCase())}
              </span>
              <span className="text-xs text-gray-500 ml-2">
                {fieldDescriptions[key]}
              </span>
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

// Simple Users icon for the header
function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" {...props}>
      <circle cx={9} cy={7} r={4} stroke="currentColor" strokeWidth={2} />
      <path d="M17 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth={2} />
      <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" stroke="currentColor" strokeWidth={2} />
      <path d="M17 17h1a4 4 0 0 1 4 4v0" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}

export default PatientConfig;