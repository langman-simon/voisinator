// inspirations :
// https://axios.rest/pages/advanced/create-an-instance
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3001/",
});
