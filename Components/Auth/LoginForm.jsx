import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const submitForm = async e => {
    e.preventDefault();

    try {
      const data = await loginUser({
        email,
        password
      });

      login(data.token);

      navigate("/");
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <form onSubmit={submitForm}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e =>
          setPassword(e.target.value)
        }
      />

      <button type="submit">
        Login
      </button>
    </form>
  );
};

export default LoginForm;