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

  const handleLogin = async(e) => {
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
      // name: email.split("@")[0],
      email,
      password
      // role: "student",
    };

    // console.log(userData);

    try {
      
     await fetch("http://localhost:5000/login/user",{
        method:"post",
        headers:{'content-type':'application/json'},
        body:JSON.stringify(userData)
      }).then(res=>res.json()).then(data=>{
        // task : if login success then move to user side/tupiq..
        // console.log(data); 
        navigate('/student');
        localStorage.setItem("JWT",data.JWT);       
      });

    } catch (error) {
      console.log(error);
    }
    

    // login(userData);
    // navigate("/student", { replace: true });
  };

  return (
    <Input
        error={error}
        title="Sign in to TUPIQ"
        subtitle="Welcome back! Please sign in to continue."
        fields={fields}
        buttonText="Continue"
        footerText="Don't have an account?"
        linkText="Sign up"
        linkTo="/register"
        onSubmit={handleLogin}
      />
  );
}
