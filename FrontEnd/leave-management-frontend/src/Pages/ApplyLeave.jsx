import { useEffect, useState } from "react";
import { applyLeave, getAllRequests } from "../api/leaveRequestService";
import Navbar from "../components/Navbar";

export default function ApplyLeave() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({
    leaveType: "CL",
    fromDate: "",
    toDate: "",
    reason: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRequests = async () => {
    if (!user?.id) return;
    try {
      const res = await getAllRequests();
      const userRequests = res.filter((r) => r.employeeId === user.id);
      setRequests(userRequests);
    } catch (err) {
      setError("Failed to fetch leave requests");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const calculateDays = (fromDate, toDate) => {
    if (!fromDate || !toDate) return 0;
    const start = new Date(fromDate);
    const end = new Date(toDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!form.fromDate || !form.toDate || !form.reason) {
    setError("Please fill all fields");
    return;
  }
  if (new Date(form.toDate) < new Date(form.fromDate)) {
    setError("To date cannot be before From date");
    return;
  }
  try {
    const leaveDTO = {
      employeeId: user.id,
      leaveType: form.leaveType,
      fromDate: form.fromDate,
      toDate: form.toDate,
      reason: form.reason,
    };

    await applyLeave(leaveDTO);

    setForm({ leaveType: "CL", fromDate: "", toDate: "", reason: "" });
    setSuccess("Leave applied successfully!");
    fetchRequests();
  } catch (err) {
    setError(err.response?.data?.message || "Failed to submit leave");
  }
};


  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Apply Leave</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md mb-6 grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
        >
          <select
            name="leaveType"
            value={form.leaveType}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="CL">Casual Leave (CL)</option>
            <option value="SL">Sick Leave (SL)</option>
            <option value="PL">Paid Leave (PL)</option>
          </select>

          <input
            type="date"
            name="fromDate"
            value={form.fromDate}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <input
            type="date"
            name="toDate"
            value={form.toDate}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <input
            type="text"
            name="reason"
            placeholder="Reason"
            value={form.reason}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <button
            type="submit"
            className="md:col-span-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Apply
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-md overflow-hidden">
            <thead className="bg-yellow-500 text-white">
              <tr>
                <th className="py-3 px-6 text-left">Leave Type</th>
                <th className="py-3 px-6 text-left">From</th>
                <th className="py-3 px-6 text-left">To</th>
                <th className="py-3 px-6 text-left">Days</th>
                <th className="py-3 px-6 text-left">Reason</th>
                <th className="py-3 px-6 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.length > 0 ? (
                requests.map((r) => (
                  <tr key={r.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-6">{r.leaveType}</td>
                    <td className="py-3 px-6">{r.fromDate}</td>
                    <td className="py-3 px-6">{r.toDate}</td>
                    <td className="py-3 px-6">{calculateDays(r.fromDate, r.toDate)}</td>
                    <td className="py-3 px-6">{r.reason}</td>
                    <td
                      className={`py-3 px-6 font-medium ${
                        r.status === "APPROVED"
                          ? "text-green-600"
                          : r.status === "REJECTED"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {r.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No leave requests submitted yet.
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
