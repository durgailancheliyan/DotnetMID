import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UsersService } from '@/services/users.service';
import { Plus, Trash2, Pencil } from 'lucide-react';
import { LocationResponse, PracticeRoleResponse, UserRequest, UserResponse } from '@/interfaces';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserSettings: React.FC = () => {
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [roles, setRoles] = useState<PracticeRoleResponse[]>([]);
  const [locations, setLocations] = useState<LocationResponse[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<UserRequest, 'id'>>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    role: '',
    locationId: '',
  });
  useEffect(() => {
    fetchUsers();
    fetchRoles();
    fetchLocations();
  }, []);

  const fetchRoles = async () => {
    try {
      const res = await UsersService.getPracticeRoles();
      setRoles(res || []);
    } catch (err) {
      toast.error('Failed to fetch roles');
    }
  };
  const fetchLocations = async () => {
    try {
      const res = await UsersService.getPracticeLocations();
      setLocations(res || []);
    } catch (err) {
      toast.error('Failed to fetch locations');
    }
  };
  const fetchUsers = async () => {
    try {
      const res = await UsersService.getUsers();
      setUsers(res || []);
    } catch (err) {
      toast.error('Failed to fetch users');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      let response;
      if (editingId) {
        response = await UsersService.updateUser(editingId, form);
        response != null ? toast.success('User updated successfully') : toast.error('Failed to update user');
      } else {
        response = await UsersService.createUser(form);
        response != null ? toast.success('User created successfully') : toast.error('Failed to create user');
      }
      setForm({ firstName: '', lastName: '', email: '', phone: '', role: '', locationId: '' });
      setEditingId(null);
      fetchUsers();
      setShowAddForm(false);
    } catch (err) {
      toast.error('Failed to save user');
    }
  };

  const handleEdit = (user: UserResponse) => {    
    setForm({ ...user });
    setEditingId(user.id);
    setShowAddForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      const response = await UsersService.deleteUser(id);
      response != null ? toast.success('User deleted successfully')  : toast.error('Failed to delete user');
      fetchUsers();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleCancelForm = () => {
    setShowAddForm(false);
    setForm({ firstName: '', lastName: '', email: '', role: '', locationId: '' });
    setEditingId(null);
  };
  return (
    <div className="space-y-6">
      {/* Add New User Button */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold">Users</h3>
        <Button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingId(null);
            setForm({ firstName: '', lastName: '', email: '', role: 'staff', locationId:'' });
          }}
          className="flex items-center gap-2"
          variant="default"
        >
          <Plus className="w-4 h-4" />
          Add New User
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSave();
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-muted p-4 rounded-lg mb-4"
        >
          <div className="space-y-2">
            <Label htmlFor="FirstName">First Name</Label>
            <Input
              id="FirstName"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              placeholder="Enter full name"
              required
            />
            <div className="space-y-2">
            <Label htmlFor="LastName">Last Name</Label>
            <Input
              id="LastName"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="Enter Last name"
              required
            />
          </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="userEmail">Email</Label>
            <Input
              id="userEmail"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter email address"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Enter Phone Number"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="userRole">Role</Label>
            <Select
              value={form.role}
              onValueChange={(value: 'admin' | 'doctor' | 'staff') =>
                setForm({ ...form, role: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="userLocation">Location</Label>
            <Select
              value={form.locationId}
              onValueChange={(value) => setForm({ ...form, locationId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.id} value={loc.id}>
                    {loc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2 md:col-span-2 justify-end">
            <Button type="button" variant="outline" onClick={handleCancelForm}>
              Cancel
            </Button>
            <Button type="submit">
              {editingId ? "Update" : "Add"}
            </Button>
          </div>
        </form>
      )}

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow border">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-2 px-3 text-left">Name</th>
              <th className="py-2 px-3 text-left">Email</th>
              <th className="py-2 px-3 text-left">Role</th>
              <th className="py-2 px-3 text-left">Location</th>
              <th className="py-2 px-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-6 text-muted-foreground">
                  No users added yet
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="py-2 px-3">{user.firstName} {user.lastName}</td>
                  <td className="py-2 px-3">{user.email}</td>
                  <td className="py-2 px-3 capitalize">
                    {roles.find(role => role.id === user.role)?.name || '-'}
                  </td>
                  <td className="py-2 px-3">
                    {locations.find(loc => loc.id === user.locationId)?.name || '-'}
                  </td>
                  <td className="py-2 px-3 flex gap-2 justify-center">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleEdit(user)}
                      aria-label="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => handleDelete(user.id)}
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserSettings;