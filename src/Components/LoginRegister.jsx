

import React, { useState } from "react";
import { FaLock, FaUser } from "react-icons/fa";
import { MdMarkEmailUnread } from "react-icons/md";

const LoginRegister = ({ onLogin }) => {
  const [showLogin, setShowLogin] = useState(false); 
  const [registeredUsers, setRegisteredUsers] = useState([]); 
  const [error, setError] = useState(""); 

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const newUser = {
      username: form.username.value,
      email: form.email.value,
      password: form.password.value,
      role: form.role.value,
    };
    setRegisteredUsers([...registeredUsers, newUser]);
    setShowLogin(true);
    setError("");
    alert("Registered successfully! Now login.");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    const user = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setError("");
      onLogin();
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          height: 100vh;
          background: url('background.jpg') no-repeat center/cover;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: Arial, sans-serif;
        }

        .wrapper {
          position: relative;
          width: 400px;
          min-height: 550px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.3);
          padding: 30px;
          transition: all 0.5s ease-in-out;
          color: #fff;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .form-box h1 {
          font-size: 24px;
          text-align: center;
          margin-bottom: 20px;
          color: #fff;
        }

        .input-box {
          position: relative;
          margin: 15px 0;
          width: 100%;
        }

        .input-box input {
          width: 80%;
          padding: 12px 40px 12px 12px;
          border: 1px solid #b2ef0bff;
          border-radius: 8px;
          font-size: 14px;
          background: rgba(255, 255, 255, 0.3);
          color: #fff;
        }

        .input-box input::placeholder {
          color: #f0f0f0;
        }

        .input-box .icon {
          position: absolute;
          right: 8px;
          top: 20%;
          left: 88%;
          transform: translateY(-30%);
          color: #e48715ff;
        }

        button {
          width: 100%;
          padding: 12px;
          background: #4CAF50;
          color: white;
          font-size: 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 10px;
        }

        button:hover {
          background: #45a049;
        }

        .remember-forget {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          margin-bottom: 15px;
          color: #fff;
        }

        .register-link {
          text-align: center;
          font-size: 13px;
          margin-top: 15px;
          color: #fff;
        }

        .register-link a {
          color: #4CAF50;
          cursor: pointer;
          font-weight: bold;
        }

        .error {
          color: #ff6b6b;
          text-align: center;
          margin-bottom: 10px;
        }
      `}</style>

      <div className="wrapper">
        {!showLogin ? (
          // Register Form
          <form onSubmit={handleRegister}>
            <h1>Register</h1>
            <div className="input-box">
              <input type="text" name="username" placeholder="Username" required />
              <FaUser className="icon" />
            </div>
            <div className="input-box">
              <input type="email" name="email" placeholder="Email" required />
              <MdMarkEmailUnread className="icon" />
            </div>
            <div className="input-box">
              <input type="password" name="password" placeholder="Password" required />
              <FaLock className="icon" />
            </div>
            <div className="input-box">
              <input type="password" placeholder="Confirm Password" required />
              <FaLock className="icon" />
            </div>
            <div className="input-box">
              <input type="text" name="role" placeholder="Roles" required />
              <FaUser className="icon" />
            </div>
            <button type="submit">Register</button>
            <div className="register-link">
              <p>
                Already have an account?{" "}
                <a onClick={() => setShowLogin(true)}>Login</a>
              </p>
            </div>
          </form>
        ) : (
          
          <form onSubmit={handleLogin}>
            <h1>Login</h1>
            {error && <div className="error">{error}</div>}
            <div className="input-box">
              <input type="email" name="email" placeholder="Email" required />
              <MdMarkEmailUnread className="icon" />
            </div>
            <div className="input-box">
              <input type="password" name="password" placeholder="Password" required />
              <FaLock className="icon" />
            </div>
            <div className="remember-forget">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#">Forgot Password?</a>
            </div>
            <button type="submit">Login</button>
            <div className="register-link">
              <p>
                Don’t have an account?{" "}
                <a onClick={() => setShowLogin(false)}>Register</a>
              </p>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default LoginRegister;

