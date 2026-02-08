import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Project Ready!</h1>
        <p className="text-gray-600 mb-8">
          The user list project has been created successfully.
          Please navigate to the Users page to see the result.
        </p>

        <Link
          href="/users"
          className="inline-block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
        >
          Go to Users Page →
        </Link>

        <div className="mt-6 text-sm text-gray-500">
          Or manually visit: <code className="bg-gray-100 px-2 py-1 rounded">/users</code>
        </div>
      </div>
    </div>
  );
}
