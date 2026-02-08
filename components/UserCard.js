'use client';

export default function UserCard({ user }) {
    const handleClick = () => {
        alert(`Name: ${user.name}\nEmail: ${user.email}`);
    };

    return (
        <div
            onClick={handleClick}
            className="p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
            <h2 className="text-xl font-bold text-gray-800 mb-2">{user.name}</h2>
            <p className="text-gray-600 mb-1">
                <span className="font-semibold">Email:</span> {user.email}
            </p>
            <p className="text-gray-500 text-sm">
                <span className="font-semibold">Company:</span> {user.company?.name || 'N/A'}
            </p>
        </div>
    );
}
