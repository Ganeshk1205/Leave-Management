import axios from "axios";
const BASE_URL = "http://localhost:8080/api/employees";

export const login = async (credentials) => {
  const res = await axios.post(`${BASE_URL}/login`, credentials);
  return res.data;
};


export const register = async (employee) => {
  const res = await axios.post(`${BASE_URL}/register`, employee);
  return res.data;
};

export const getAllEmployees = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const updateEmployee = async (id, employee) => {
  const res = await axios.put(`${BASE_URL}/${id}`, employee);
  return res.data;
};

export const deleteEmployee = async (id) => {
  return axios.delete(`${BASE_URL}/${id}`);
};
