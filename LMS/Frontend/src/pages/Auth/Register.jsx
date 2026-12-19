
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/Input";

const fields = [
  {
    name: "firstName",
    label: "First name",
    type: "text",
    placeholder: "Enter your first name",
    required: true,
    minLength: 2,
    autoComplete: "given-name",
  },
  {
    name: "lastName",
    label: "Last name",
    type: "text",
    placeholder: "Enter your last name",
    required: true,
    minLength: 2,
    autoComplete: "family-name",
  },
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
    placeholder: "Minimum 8 characters",
    required: true,
    minLength: 8,
    autoComplete: "new-password",
  },
];

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = Object.fromEntries(
        new FormData(e.currentTarget)
      );

      const firstName = data.firstName.trim();
      const lastName = data.lastName.trim();
      const email = data.email.trim().toLowerCase();
      const password = data.password;

      // Validate form
      if (!firstName || !lastName || !email || !password) {
        setError("Please fill in all required fields.");
        return;
      }

      if (password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      // Registration API
      const response = await fetch(
        "http://localhost:5000/create/user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: `${firstName} ${lastName}`,
            email,
            password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
          result.msg ||
          result.message ||
          "Registration failed."
        );
      }

      // Check user and JWT token
      if (!result.user || !result.JWT) {
        throw new Error("Invalid server response.");
      }

      // Save user and token
      login(result.user, result.JWT);

      // Navigate to student dashboard
      navigate("/student", { replace: true });

    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Input
      error={error}
      title="Create your TUPIQ account"
      subtitle="Welcome! Fill in your details to get started."
      fields={fields}
      loading={loading}
      buttonText={loading ? "Creating Account..." : "Create Account"}
      footerText="Already have an account?"
      linkText="Sign in"
      linkTo="/login"
      onSubmit={handleRegister}
    />
  );
}
