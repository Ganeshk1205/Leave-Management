import axios from "axios";
const BASE_URL = "http://localhost:8080/api/leave-requests";

// Apply leave via DTO
export const applyLeave = async (leaveRequestDTO) => {
  const res = await axios.post(`${BASE_URL}/apply`, leaveRequestDTO);
  return res.data;
};

export const getAllRequests = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const approveLeave = async (id) => {
  const res = await axios.put(`${BASE_URL}/${id}/approve`);
  return res.data;
};

export const rejectLeave = async (id) => {
  const res = await axios.put(`${BASE_URL}/${id}/reject`);
  return res.data;
};
