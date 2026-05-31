import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";

const SignupForm = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const submitForm = async e => {
    e.preventDefault();

    try {
      const data = await registerUser({
        email,
        password
      });

      login(data.token);

      navigate("/");
    } catch (error) {
      alert("Signup Failed");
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
        Register
      </button>
    </form>
  );
};

export default SignupForm;