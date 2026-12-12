// inspiration :
// https://dev.to/edriso/axios-a-simple-practical-guide-with-examples-2eo8
import { apiInstance } from "./apiService";

const authService = async (email, password) => {
  const response = await apiInstance.post("/user/login", { email, password });

  return response.data;
};

export default authService;
