import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import Dashboard from "./Pages/DashBoard";
import LeaveBalances from "./Pages/LeaveBalances";
import LeaveRequests from "./Pages/LeaveRequests";
import ApplyLeave from "./Pages/ApplyLeave";
import Register from "./Pages/Register"; 
import EmployeeManagement from "./Pages/EmployeeManagement";
function ProtectedRoute({ children, allowedRoles }) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return <Navigate to="/login" />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "EMPLOYEE"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employees"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <EmployeeManagement/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave-balances"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <LeaveBalances />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave-requests"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <LeaveRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/apply-leave"
          element={
            <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
              <ApplyLeave />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
