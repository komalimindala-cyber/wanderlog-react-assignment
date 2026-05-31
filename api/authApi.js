import axios from "axios";

export const loginUser = async userData => {
  const response = await axios.post(
    "https://reqres.in/api/login",
    userData
  );

  return response.data;
};

export const registerUser = async userData => {
  const response = await axios.post(
    "https://reqres.in/api/register",
    userData
  );

  return response.data;
};