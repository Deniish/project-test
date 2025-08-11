import React from "react";
import "./App.css";
import logo from "/logo.png";

export default function App() {
  return (
    <div className="page-container" >
      <div className="content-box">
        {/* Left Side */}
        <div className="left">
          <img src={logo} alt="Better Market" className="logo" />
          <h1 className="left-text">
            Say hello to global food and beverage producers and suppliers, all in one place
          </h1>
        </div>

        {/* Right Side */}
        <div className="right">
          <h1 className="heading">
            Let’s get started <br /> with a few simple steps
          </h1>

          <form className="form" onSubmit={(e) => e.preventDefault()}>
            <label>Email</label>
            <input type="email" />

            <label>FullName</label>
            <input type="text" />

            <label>Password</label>
            <input type="password" />

            <button type="button">Sign up</button>

            <p className="terms">
              By signing up, you agree to our{" "}
              <a href="#" className="terms-link">Terms of Service</a>.
            </p>
            <p className="login-text">
              Already have an account? <a href="#" className="login-link">Log in</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
