import axios from "axios";
const BASE_URL = "http://localhost:8080/api/leave-balances";

export const assignBalance = async (employeeId, cl, sl, pl) => {
  const res = await axios.post(`${BASE_URL}/assign/${employeeId}?cl=${cl}&sl=${sl}&pl=${pl}`);
  return res.data;
};

export const getAllBalances = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const updateBalance = async (id, cl, sl, pl) => {
  const res = await axios.put(`${BASE_URL}/${id}?cl=${cl}&sl=${sl}&pl=${pl}`);
  return res.data;
};
