import axios from "axios";
import { ApiHelperFunction } from "./ApiHelper";

// Fetch posts using the helper function (similar to your async thunk pattern)
export const fetchPosts = async (payload = {}) => {
  const response = await ApiHelperFunction({
    url: "/posts",
    method: "get",
    params: payload, // Use params for GET request query parameters
    // data: payload, // Remove this line
  });

  return {
    data: response.data,
  };
};

// Example of a POST request (like your projectColumnList)
export const createPost = async (payload) => {
  const response = await ApiHelperFunction({
    url: "/posts",
    method: "post",
    data: payload,
  });

  return {
    data: response.data,
  };
};
