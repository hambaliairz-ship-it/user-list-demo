'use client';

import { useState } from 'react';
import UserCard from './UserCard';
import AddUserForm from './AddUserForm';

export default function UserList({ initialUsers }) {
    const [users, setUsers] = useState(initialUsers);

    const handleAddUser = (newUser) => {
        // Update state user lokal (Optimistic UI update)
        // Menambahkan user baru di paling depan array
        setUsers([newUser, ...users]);
    };

    return (
        <div>
            {/* Form Penambahan User */}
            <AddUserForm onAddUser={handleAddUser} />

            {/* Daftar User */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}
