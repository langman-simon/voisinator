// inspirations :
// https://axios.rest/pages/advanced/create-an-instance
import axios from "axios";

const apiInstance = axios.create({
  baseURL: "http://localhost:3001/api/v1",
});

export default apiInstance;
