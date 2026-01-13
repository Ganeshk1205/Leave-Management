import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Leave Management</h1>

      <div className="flex gap-6 items-center">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>

        {user?.role === "ADMIN" && (
          <>
            <Link to="/employees" className="hover:underline">Employees</Link>
            <Link to="/leave-balances" className="hover:underline">Leave Balances</Link>
            <Link to="/leave-requests" className="hover:underline">Leave Requests</Link>
          </>
        )}

        {user?.role === "EMPLOYEE" && (
          <Link to="/apply-leave" className="hover:underline">Apply Leave</Link>
        )}

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
