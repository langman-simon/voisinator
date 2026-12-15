//inspiration :
// https://reactrouter.com/api/hooks/useNavigate

import { useState } from "react";
import { authService } from "../services/authService";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlice";
import { getUserById } from "../services/userService";
import { useNavigate } from "react-router";
import getErrorMessage from "../utils/getErrorMessage";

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
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleLogin}>
        <header className="login-header">
          <h1>Voisinator</h1>
          <p>Espionnez vos utilisateurs.</p>
        </header>

        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@exemple.be"
          autoCapitalize="none"
          autoComplete="username"
          required
        />

        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />
        <button className="btn-primary" type="submit">
          Se connecter
        </button>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </form>
    </div>
  );
}
