'use client';

import { useState } from 'react';

export default function AddUserForm({ onAddUser }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulasi POST request ke API
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/users', {
                method: 'POST',
                body: JSON.stringify({
                    name: name,
                    email: email,
                    company: { name: 'New Company Ltd' } // Data dummy
                }),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8',
                },
            });

            const newUser = await res.json();

            // Karena ID dari JSONPlaceholder selalu 11, kita acak biar key unik
            newUser.id = Date.now();

            // Kirim data baru ke parent component
            onAddUser(newUser);

            // Reset form
            setName('');
            setEmail('');
            alert('User successfully added (Simulated)!');
        } catch (error) {
            console.error('Error adding user:', error);
            alert('Failed to add user');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Add New User</h3>
            <div className="flex flex-col md:flex-row gap-4">
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors disabled:bg-blue-300 pointer-events-auto cursor-pointer"
                >
                    {isSubmitting ? 'Adding...' : 'Add User'}
                </button>
            </div>
        </form>
    );
}
