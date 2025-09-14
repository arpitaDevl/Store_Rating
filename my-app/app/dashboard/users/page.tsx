export default function UsersPage() {
  const totalUsers = 120; // Replace with API/db count

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-sm">
      <h2 className="text-2xl font-bold">Total Users</h2>
      <p className="text-3xl mt-4">{totalUsers}</p>
    </div>
  );
}
