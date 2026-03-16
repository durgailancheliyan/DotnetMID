import React, { useState } from "react";
import { Plus, Edit, Trash2, Save } from "lucide-react";
import { useModal } from "@/contexts/ModalContext";

type PaymentConfig = {
  id: number;
  name: string;
  value: string;
  description?: string;
};

const initialConfigs: PaymentConfig[] = [
  {
    id: 1,
    name: "Default Late Fee",
    value: "25",
    description: "Default late fee for overdue payments",
  },
  {
    id: 2,
    name: "Default Down Payment",
    value: "500",
    description: "Default down payment for new treatments",
  },
];

const PaymentConfig: React.FC = () => {
  const [configs, setConfigs] = useState<PaymentConfig[]>(initialConfigs);
  const { showModal, hideModal } = useModal();

  const openConfigModal = (config?: PaymentConfig) => {
    function ConfigFormModal({ initialForm }: { initialForm: Partial<PaymentConfig> }) {
      const [localForm, setLocalForm] = useState<Partial<PaymentConfig>>(initialForm);

      const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setLocalForm((prev) => ({
          ...prev,
          [name]: value,
        }));
      };

      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!localForm.name || !localForm.value) return;
        if (config) {
          setConfigs((prev) =>
            prev.map((c) =>
              c.id === config.id
                ? { ...c, ...localForm }
                : c
            )
          );
        } else {
          setConfigs((prev) => [
            ...prev,
            {
              ...(localForm as PaymentConfig),
              id: Date.now(),
            },
          ]);
        }
        hideModal();
      };

      return (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col flex-1 h-full bg-white rounded-l-2xl shadow-lg max-w-md w-full p-8"
          style={{ minWidth: 350 }}
        >
          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            {config ? "Edit Payment Config" : "Add Payment Config"}
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                name="name"
                placeholder="Config Name"
                value={localForm.name || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
              <input
                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                name="value"
                placeholder="Value"
                value={localForm.value || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                name="description"
                placeholder="Description"
                value={localForm.description || ""}
                onChange={handleChange}
                rows={2}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-8">
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow"
            >
              <Save className="w-5 h-5" />
              {config ? "Update Config" : "Add Config"}
            </button>
            <button
              type="button"
              onClick={hideModal}
              className="w-full py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition font-semibold"
            >
              Close
            </button>
          </div>
        </form>
      );
    }

    showModal(<ConfigFormModal initialForm={config || {}} />);
  };

  const handleRemove = (id: number) => {
    setConfigs((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto pt-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-blue-800">Practice Payment Configuration</h2>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          onClick={() => openConfigModal()}
        >
          <Plus className="w-5 h-5" /> Add Config
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="bg-blue-50 text-blue-900">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Value</th>
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {configs.length === 0 && (
              <tr>
                <td colSpan={4} className="text-gray-400 p-3 text-center">
                  No payment configuration found
                </td>
              </tr>
            )}
            {configs.map((config) => (
              <tr key={config.id} className="border-b hover:bg-blue-50 transition">
                <td className="p-3 font-semibold">{config.name}</td>
                <td className="p-3">{config.value}</td>
                <td className="p-3 text-xs text-gray-600">{config.description}</td>
                <td className="p-3 flex gap-2 items-center">
                  <button
                    type="button"
                    className="text-xs text-yellow-600 hover:underline flex items-center gap-1"
                    onClick={() => openConfigModal(config)}
                  >
                    <Edit className="inline w-4 h-4" /> Edit
                  </button>
                  <button
                    type="button"
                    className="text-xs text-red-500 hover:underline flex items-center gap-1"
                    onClick={() => handleRemove(config.id)}
                  >
                    <Trash2 className="inline w-4 h-4" /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentConfig;