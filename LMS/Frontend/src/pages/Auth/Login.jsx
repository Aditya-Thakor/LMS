
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/Input";

const fields = [
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "Enter your email address",
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    autoComplete: "current-password",
    minLength: 6,
  },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const data = Object.fromEntries(
      new FormData(e.currentTarget)
    );

    const email = data.email.trim().toLowerCase();
    const password = data.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const userData = {
      name: email.split("@")[0],
      email,
      role: "student",
    };

    login(userData);
    navigate("/student", { replace: true });
  };

  return (
    <div>
      {error && (
        <p className="mb-4 text-center text-sm text-red-600">
          {error}
        </p>
      )}

      <Input
        title="Sign in to LearnHub"
        subtitle="Welcome back! Please sign in to continue."
        fields={fields}
        buttonText="Continue"
        footerText="Don't have an account?"
        linkText="Sign up"
        linkTo="/register"
        onSubmit={handleLogin}
      />
    </div>
  );
}
