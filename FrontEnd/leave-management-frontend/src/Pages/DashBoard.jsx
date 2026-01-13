import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAllEmployees } from "../api/employeeService";
import { getAllBalances } from "../api/leaveBalanceService";
import { getAllRequests } from "../api/leaveRequestService";
import { Users, ClipboardList, Clock, Briefcase } from "lucide-react";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [employees, setEmployees] = useState([]);
  const [balances, setBalances] = useState([]);
  const [requests, setRequests] = useState([]);

  const fetchData = async () => {
    if (user.role === "ADMIN") {
      setEmployees(await getAllEmployees());
      setBalances(await getAllBalances());
      setRequests(await getAllRequests());
    } else {
      const allRequests = await getAllRequests();
      const allBalances = await getAllBalances();
      setRequests(allRequests.filter(r => r.employeeId === user.id));
      setBalances(allBalances.filter(b => b.employeeId === user.id));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const pendingRequests = requests.filter(r => r.status === "PENDING").length;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, {user.name}
          </h2>
          <p className="text-gray-500 mt-1">
            {user.role === "ADMIN"
              ? "Admin dashboard overview"
              : "Your leave summary"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.role === "ADMIN" && (
            <>
              <StatCard
                title="Total Employees"
                value={employees.length}
                icon={<Users />}
                color="indigo"
              />
              <StatCard
                title="Leave Balances Assigned"
                value={balances.length}
                icon={<Briefcase />}
                color="green"
              />
              <StatCard
                title="Pending Requests"
                value={pendingRequests}
                icon={<Clock />}
                color="yellow"
              />
            </>
          )}

          {user.role === "EMPLOYEE" && (
            <>
              <StatCard
                title="Casual Leave (CL)"
                value={balances[0]?.casualLeave ?? 0}
                icon={<ClipboardList />}
                color="indigo"
              />
              <StatCard
                title="Sick Leave (SL)"
                value={balances[0]?.sickLeave ?? 0}
                icon={<ClipboardList />}
                color="green"
              />
              <StatCard
                title="Paid Leave (PL)"
                value={balances[0]?.paidLeave ?? 0}
                icon={<ClipboardList />}
                color="yellow"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    indigo: "border-indigo-500 text-indigo-600",
    green: "border-green-500 text-green-600",
    yellow: "border-yellow-500 text-yellow-600",
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${colors[color]}
      hover:shadow-md transition-all duration-200`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-gray-500 font-medium">{title}</h3>
        <div className={`${colors[color]}`}>{icon}</div>
      </div>
      <p className="text-3xl font-bold text-gray-800 mt-3">{value}</p>
    </div>
  );
}
