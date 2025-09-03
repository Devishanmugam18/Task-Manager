import axios from "axios";

const API_URL = "http://localhost:5000/users";

// Register new user
export const registerUser = (user) => axios.post(API_URL, user);

// Login user (we’ll just check if exists)
export const loginUser = async (email, password) => {
  const res = await axios.get(`${API_URL}?email=${email}&password=${password}`);
  return res.data[0]; // return first matched user
};
