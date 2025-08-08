import axios from "axios";

// API service for posts
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper function similar to your ApiHelperFunction
export const ApiHelperFunction = async ({
  url,
  method,
  is_support_Api,
  data,
  params,
  formData,
  dispatch,
  isNgrok,
  headers = null,
}) => {
  try {
    let requestObj: any = { url, method, data, params };

    if (headers) {
      requestObj.headers = headers;
    }

    const response = await api(requestObj);
    return { data: response.data };
  } catch (error) {
    if (error?.response) {
      return { data: error.response.data };
    } else {
      throw error;
    }
  }
};
