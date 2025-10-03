"use client";

import { useEffect, useState } from "react";
import { FormEvent } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading users...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users</h1>
     <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
  <thead className="bg-blue-600 text-white">
    <tr>
      <th className="py-3 px-4 text-left">ID</th>
      <th className="py-3 px-4 text-left">Name</th>
      <th className="py-3 px-4 text-left">Email</th>
    </tr>
  </thead>
<tbody>
  {users.map((user, index) => (
    <tr
      key={user.id}
      className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
    >
      <td className="py-2 px-4 border-b text-gray-900 font-medium">{user.id}</td>
      <td className="py-2 px-4 border-b text-gray-900 font-medium">{user.name}</td>
      <td className="py-2 px-4 border-b text-gray-900 font-medium">{user.email}</td>
    </tr>
  ))}
</tbody>

</table>

 <div className="mt-6 bg-white p-4 rounded-lg shadow">
  <h2 className="text-xl font-bold mb-3">Add New User</h2>
  <form
    onSubmit={(e: FormEvent) => {
      e.preventDefault();
      const newUser: User = {
        id: users.length + 1,
        name: "New User",
        email: "newuser@example.com",
      };
      setUsers([...users, newUser]);
    }}
    className="flex space-x-4"
  >
    <input
      type="text"
      placeholder="Name"
      className="flex-1 p-2 border rounded-lg"
    />
    <input
      type="email"
      placeholder="Email"
      className="flex-1 p-2 border rounded-lg"
    />
    <button
      type="submit"
      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
    >
      Add User
    </button>
  </form>
</div>

    </div>
  );
}
