import { useEffect, useState } from "react";
import { getAllEmployees } from "../api/employeeService";
import { getAllBalances, assignBalance, updateBalance } from "../api/leaveBalanceService";
import Navbar from "../components/Navbar";

export default function LeaveBalances() {
  const [employees, setEmployees] = useState([]);
  const [balances, setBalances] = useState([]);
  const [form, setForm] = useState({ cl: 0, sl: 0, pl: 0 });
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [error, setError] = useState("");

  const fetchEmployeesAndBalances = async () => {
    const emps = await getAllEmployees();
    setEmployees(emps);
    const bals = await getAllBalances();
    setBalances(bals);
  };

  useEffect(() => {
    fetchEmployeesAndBalances();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: Number(e.target.value) });
  };

  const handleAssign = async () => {
    if (!selectedEmployeeId) return;
    try {
      const existing = balances.find((b) => b.employeeId === selectedEmployeeId);
      if (existing) {
        await updateBalance(existing.id, form.cl, form.sl, form.pl);
      } else {
        await assignBalance(selectedEmployeeId, form.cl, form.sl, form.pl);
      }
      setForm({ cl: 0, sl: 0, pl: 0 });
      setSelectedEmployeeId(null);
      fetchEmployeesAndBalances();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign leave");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Assign / Update Leave Balances</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <select
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={selectedEmployeeId || ""}
              onChange={(e) => setSelectedEmployeeId(Number(e.target.value))}
            >
              <option value="" disabled>Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.email})</option>
              ))}
            </select>
            <input
              type="number"
              name="cl"
              placeholder="Casual Leave"
              value={form.cl}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="number"
              name="sl"
              placeholder="Sick Leave"
              value={form.sl}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="number"
              name="pl"
              placeholder="Paid Leave"
              value={form.pl}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button
              onClick={handleAssign}
              className="md:col-span-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Assign / Update
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-md overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left">Employee</th>
                <th className="py-3 px-6 text-left">Casual Leave</th>
                <th className="py-3 px-6 text-left">Sick Leave</th>
                <th className="py-3 px-6 text-left">Paid Leave</th>
              </tr>
            </thead>
            <tbody>
              {balances.map((b) => {
                const emp = employees.find((e) => e.id === b.employeeId);
                return (
                  <tr key={b.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-6">{emp ? emp.name : "Unknown"}</td>
                    <td className="py-3 px-6">{b.casualLeave}</td>
                    <td className="py-3 px-6">{b.sickLeave}</td>
                    <td className="py-3 px-6">{b.paidLeave}</td>
                  </tr>
                );
              })}
              {balances.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">
                    No leave balances assigned yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
