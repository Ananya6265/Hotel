import axios from "axios";

const commonAPI = async (httpMethod, url, reqBody, auth = false, extraHeaders = {}) => {
  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const token = localStorage.getItem("token"); 
    if (token) {
      defaultHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const headers = { ...defaultHeaders, ...extraHeaders };

  try {
    const response = await axios({
      method: httpMethod,
      url,
      data: reqBody,
      headers,
    });

    return response;
  } catch (error) {
    return error.response;
  }
};

export default commonAPI;
