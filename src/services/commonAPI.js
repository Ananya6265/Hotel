import axios from "axios";

const commonAPI = async (method, url, data = null, token = null, isFormData = false) => {
  try {
    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

   const response = await axios({
  method,
  url,
  data: method.toLowerCase() !== "get" ? data : null,
  params: method.toLowerCase() === "get" ? data : null,
  headers,
});

    return response; 
  } catch (error) {
    throw error.response || { message: error.message };
  }
};

export default commonAPI;
