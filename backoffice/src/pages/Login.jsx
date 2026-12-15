//inspiration :
// https://reactrouter.com/api/hooks/useNavigate

import { useState } from "react";
import { authService } from "../services/authService";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlice";
import { getUserById } from "../services/userService";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    try {
      const { user, token } = await authService(email, password);
      const userData = await getUserById(user.id, token);

      if (!userData) throw new Error("User not found");

      if (userData.role_label !== "admin") {
        throw new Error("Unauthorized");
      }

      dispatch(login({ connectedUser: userData, token }));

      navigate("/users", { replace: true });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleLogin}>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
          autoCapitalize="none"
        ></input>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        ></input>
        <button className="btn-primary" type="submit">
          se Connecter
        </button>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </form>
    </div>
  );
}
