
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
    minLength: 8,
    autoComplete: "new-password",
    required: true,
  },
];

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleRegister = async(e) => {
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

    // const userData = {
    //   name: `${firstName} ${lastName}`,
    //   firstName,
    //   lastName,
    //   email,
    //   role: "student",
    // };
    const userData = {
      username: `${firstName}_${lastName}`,
      email,
      password,
    };


    try {
      await fetch("http://localhost:5000/create/user",{
        method:"POST",
        headers:{'content-type':'application/json'},
        body:JSON.stringify(userData)
      }).then(res=>res.json()).then(data=>{
        console.log(data);
      })
    } catch (error) {
      console.log(error);      
    }
    


    // login(userData);
    // navigate("/student", { replace: true });
  };

  return (
    <div>
      {error && (
        <p className="mb-4 text-center text-sm text-red-600">
          {error}
        </p>
      )}

      <Input
        title="Create your TUPIQ account"
        subtitle="Welcome! Fill in your details to get started."
        fields={fields}
        buttonText="Create Account"
        footerText="Already have an account?"
        linkText="Sign in"
        linkTo="/login"
        onSubmit={handleRegister}
      />
    </div>
  );
}
