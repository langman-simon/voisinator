// inspiration :
// https://hygraph.com/blog/routing-in-react
import { Routes, Route } from "react-router";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Publications from "./pages/Publications";
import Categories from "./pages/Categories";
import Roles from "./pages/Roles";
import RequireAdmin from "./routes/RequireAdmin";
import AdminLayout from "./layouts/AdminLayout";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<RequireAdmin />}>
        <Route element={<AdminLayout />}>
          <Route path="/users" element={<Users />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/roles" element={<Roles />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
