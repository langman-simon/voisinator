// https://hygraph.com/blog/routing-in-react
import { Routes, Route } from "react-router";
import {
  Login,
  Users,
  Publications,
  Participations,
  Categories,
  Roles,
} from "./src/pages";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/users" element={<Users />} />
      <Route path="/publications" element={<Publications />} />
      <Route path="/participations" element={<Participations />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/roles" element={<Roles />} />
    </Routes>
  );
};

export default App;
