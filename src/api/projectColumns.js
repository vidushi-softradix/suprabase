import axios from "axios";

// API service for project columns
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// This is equivalent to your projectColumnList async thunk
export const fetchProjectColumns = async (payload) => {
  const response = await ApiHelperFunction({
    url: "/posts", // Using posts as example, replace with your actual endpoint
    method: "post",
    data: payload,
  });

  return {
    data: response.data,
  };
};
