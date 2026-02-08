import UserList from '@/components/UserList';

export default async function UsersPage() {
    // 1. Fetch Initial Data di Server
    const res = await fetch('https://jsonplaceholder.typicode.com/users', {
        cache: 'no-store'
    });

    if (!res.ok) {
        throw new Error('Failed to fetch data');
    }

    const initialUsers = await res.json();

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="container mx-auto">
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">User Directory</h1>

                {/* 
          2. Pass data awal ke Client Component (UserList).
          Ini memungkinkan kita mengelola state (tambah/hapus) di sisi client
          setelah data pertama kali dimuat oleh server.
        */}
                <UserList initialUsers={initialUsers} />
            </div>
        </div>
    );
}
