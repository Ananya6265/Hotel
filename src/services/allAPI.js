import commonAPI from "./commonAPI";
import SERVER_URL from "./serverUrl";



const getToken = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
};

export const registerAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/api/register`, reqBody);
};

export const loginAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/api/login`, reqBody);
};


// ---------------- Rooms ----------------
export const getRoomsAPI = async () => {
  const response = await commonAPI("GET", `${SERVER_URL}/api/rooms/all`);
  return response.data; // <-- return the data
};

export const addRoomAPI = async (reqBody, token) => {
  const response = await commonAPI("POST", `${SERVER_URL}/api/rooms/add`, reqBody, token);
  return response.data; // <-- return the data
};
