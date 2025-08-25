"use client";
import { useAuth } from "@/context/AuthContext";
import { useSearchParams } from "next/navigation";
import React, { useState } from "react";

const Login = () => {
  const params = useSearchParams();
  const isReg = params.get("register");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistration, setIsRegistration] = useState(isReg);
  const [error, setError] = useState(null);
  const [Authenticating, setAuthenticating] = useState(false);
  const { signup, login } = useAuth();

  async function Authenticate() {
    if (
      !email ||
      !email.includes("@") ||
      !password ||
      password.length < 6 ||
      Authenticating
    ) {
      return;
    }

    setError(null);
    setAuthenticating(true);

    try {
      if (isRegistration) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
    } catch (e) {
      console.log(e.message);
      setError(e.message);
    } finally {
      setAuthenticating(false);
    }
  }

  return (
    <div className="login">
      <h2>{isRegistration ? "Create an account" : "Login"}</h2>
      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}
      <input
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
        placeholder="Email"
        type="email"
      />
      <input
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
        placeholder="Password"
        type="password"
      />
      <button onClick={Authenticate} disabled={Authenticating}>
        Submit
      </button>
      <div className="full-line" />
      <div>
        <p>
          {isRegistration
            ? "Already have an account?"
            : "Don't have an account?"}
        </p>
        <button
          onClick={() => {
            setIsRegistration(!isRegistration);
          }}
        >
          {isRegistration ? "Log in" : "Sign Up"}
        </button>
      </div>
    </div>
  );
};

export default Login;
