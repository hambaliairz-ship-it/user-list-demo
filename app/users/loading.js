export default function Loading() {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Loading Users...</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 container mx-auto">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-gray-200 h-40 rounded-lg animate-pulse"></div>
                ))}
            </div>
        </div>
    );
}
