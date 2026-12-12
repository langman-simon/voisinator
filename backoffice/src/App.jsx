// inspiration :
// https://hygraph.com/blog/routing-in-react
import { Routes, Route } from "react-router";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Publications from "./pages/Publications";
import Participations from "./pages/Participations";
import Categories from "./pages/Categories";
import Roles from "./pages/Roles";
import RequireAdmin from "./routes/RequireAdmin";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<RequireAdmin />}>
        <Route path="/users" element={<Users />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/participations" element={<Participations />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/roles" element={<Roles />} />
      </Route>
    </Routes>
  );
};

export default App;
