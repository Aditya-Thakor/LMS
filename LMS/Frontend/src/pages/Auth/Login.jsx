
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
    required: true,
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    required: true,
    minLength: 6,
    autoComplete: "current-password",
  },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Get form data
      const data = Object.fromEntries(
        new FormData(e.currentTarget)
      );

      const email = data.email.trim().toLowerCase();
      const password = data.password;

      // Validate input
      if (!email || !password) {
        setError("Please enter your email and password.");
        return;
      }

      // API request
      const response = await fetch(
        "http://localhost:5000/login/user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const result = await response.json();

      // Check API response
      if (!response.ok) {
        throw new Error(
          result.msg || "Login failed."
        );
      }

      // Check user and JWT token
      if (!result.firstUser || !result.JWT) {
        throw new Error("Invalid server response.");
      }

      // Save user and token in AuthContext
      login(result.firstUser, result.JWT);

      // Navigate to student dashboard
      navigate("/student", { replace: true });

    } catch (error) {
      setError(
        error.message || "An error occurred during login."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <Input
      error={error}
      title="Sign in to TUPIQ"
      subtitle="Welcome back! Please sign in to continue."
      fields={fields}
      loading={loading}
      buttonText={loading ? "Signing in..." : "Continue"}
      footerText="Don't have an account?"
      linkText="Sign up"
      linkTo="/register"
      onSubmit={handleLogin}
    />
  );
}
