import { useEffect, useState } from "react";
import { getAllRequests, approveLeave, rejectLeave } from "../api/leaveRequestService";
import { getAllEmployees } from "../api/employeeService";
import Navbar from "../components/Navbar";

export default function LeaveRequests() {
  const [requests, setRequests] = useState([]);
  const [employees, setEmployees] = useState([]);

  const fetchData = async () => {
    const allRequests = await getAllRequests();
    const allEmployees = await getAllEmployees();
    setRequests(allRequests);
    setEmployees(allEmployees);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (id) => {
    await approveLeave(id);
    fetchData();
  };

  const handleReject = async (id) => {
    await rejectLeave(id);
    fetchData();
  };

  const getEmployeeName = (id) => {
    const emp = employees.find((e) => e.id === id);
    return emp ? emp.name : "Unknown";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Leave Requests</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-md overflow-hidden">
            <thead className="bg-yellow-500 text-white">
              <tr>
                <th className="py-3 px-6 text-left">Employee</th>
                <th className="py-3 px-6 text-left">Leave Type</th>
                <th className="py-3 px-6 text-left">From</th>
                <th className="py-3 px-6 text-left">To</th>
                <th className="py-3 px-6 text-left">Days</th>
                <th className="py-3 px-6 text-left">Reason</th>
                <th className="py-3 px-6 text-left">Status</th>
                <th className="py-3 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-6">{getEmployeeName(req.employeeId)}</td>
                  <td className="py-3 px-6">{req.leaveType}</td>
                  <td className="py-3 px-6">{req.fromDate}</td>
                  <td className="py-3 px-6">{req.toDate}</td>
                  <td className="py-3 px-6">{req.days}</td>
                  <td className="py-3 px-6">{req.reason}</td>
                  <td className={`py-3 px-6 font-medium ${
                    req.status === "APPROVED" ? "text-green-600" :
                    req.status === "REJECTED" ? "text-red-600" : "text-yellow-600"
                  }`}>{req.status}</td>
                  <td className="py-3 px-6 text-center space-x-2">
                    {req.status === "PENDING" && (
                      <>
                        <button
                          onClick={() => handleApprove(req.id)}
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(req.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-gray-500">
                    No leave requests found.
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
