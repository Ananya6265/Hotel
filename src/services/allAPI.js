import commonAPI from "./commonAPI";
import SERVER_URL from "./serverUrl";

export const registerAPI = async (reqBody) => {
  const response = await commonAPI("POST", `${SERVER_URL}/api/register`, reqBody);
  return response.data;
};

export const loginAPI = async (reqBody) => {
  const response = await commonAPI("POST", `${SERVER_URL}/api/login`, reqBody);
  return response.data;
};


export const getRoomsAPI = async () => {
  const response = await commonAPI("GET", `${SERVER_URL}/api/rooms/all`);
  return response.data;
};

export const addRoomAPI = async (reqBody, token) => {
  const response = await commonAPI("POST", `${SERVER_URL}/api/rooms/add`, reqBody, token);
  return response.data;
};





