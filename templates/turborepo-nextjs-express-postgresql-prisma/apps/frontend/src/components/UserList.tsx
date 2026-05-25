'use client';

import { useEffect, useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export default function UserList() {
  const [users, setUsers]   = useState<User[]>([]);
  const [name, setName]     = useState('');
  const [email, setEmail]   = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API}/users`);
      if (!res.ok) throw new Error('Failed to fetch');
      setUsers(await res.json());
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${API}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    });
    setName(''); setEmail('');
    fetchUsers();
  };

  const deleteUser = async (id: string) => {
    await fetch(`${API}/users/${id}`, { method: 'DELETE' });
    fetchUsers();
  };

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (error)   return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-6">
      <form onSubmit={createUser} className="bg-white rounded-xl shadow p-6 space-y-3">
        <h2 className="font-semibold text-lg">Add User</h2>
        <input
          className="w-full border rounded-lg px-3 py-2 text-sm"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          className="w-full border rounded-lg px-3 py-2 text-sm"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          Create
        </button>
      </form>

      <div className="bg-white rounded-xl shadow divide-y">
        {users.length === 0 && (
          <p className="px-6 py-4 text-gray-400 text-sm">No users yet.</p>
        )}
        {users.map(u => (
          <div key={u.id} className="flex items-center justify-between px-6 py-4">
            <div>
              <p className="font-medium text-gray-900">{u.name}</p>
              <p className="text-sm text-gray-500">{u.email}</p>
            </div>
            <button
              onClick={() => deleteUser(u.id)}
              className="text-xs text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
