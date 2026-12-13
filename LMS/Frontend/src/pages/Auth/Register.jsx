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
    autoComplete: "given-name",
    required: true,
    minLength: 2,
  },
  {
    name: "lastName",
    label: "Last name",
    type: "text",
    placeholder: "Enter your last name",
    autoComplete: "family-name",
    required: true,
    minLength: 2,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "Enter your email address",
    autoComplete: "email",
    required: true,
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Create a password (minimum 8 characters)",
    autoComplete: "new-password",
    minLength: 8,
    required: true,
  },
];

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const data = Object.fromEntries(
      new FormData(e.currentTarget)
    );

    const firstName = data.firstName.trim();
    const lastName = data.lastName.trim();
    const email = data.email.trim().toLowerCase();
    const password = data.password;

    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/create/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: `${firstName}_${lastName}`,
          email,
          password,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.user) {
        throw new Error(result.message || "Registration failed.");
      }

      login(result.user);
      navigate("/student", { replace: true });
    } catch (err) {
      setError(err.message);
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
