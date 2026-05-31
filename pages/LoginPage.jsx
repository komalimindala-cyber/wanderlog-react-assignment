import LoginForm from "../components/Auth/LoginForm";

const LoginPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;