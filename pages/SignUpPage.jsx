import SignupForm from "../components/Auth/SignupForm";

const SignupPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign Up</h2>
        <SignupForm />
      </div>
    </div>
  );
};

export default SignupPage;