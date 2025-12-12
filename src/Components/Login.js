import React from "react";
import "../Styles/Login.css";


export default function Login() {

   

  return (
    <div className="login-wrapper">
      
      {/* Left Blue Panel */}
      <div className="left-panel">
         
          
        
      </div>

      {/* Right Login Panel */}
      <div className="right-panel">

         <h2 className="hotel-subtitle">Login</h2>


        <input type="text" placeholder="Username" className="input-box" />
        <input type="password" placeholder="Password" className="input-box" />

        <button className="login-btn">Login</button>

        <p className="forgot" style={{fontSize:15}}><span>Forgot password?</span></p>
        <p className="register" style={{fontSize:15}}>
          Don’t have an account? <span>Register</span>
        </p>
      </div>
    </div>
  );
}
