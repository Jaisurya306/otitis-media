import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Button from '../../components/button/Button';
import Text from '../../components/text/Text'
import Input from '../../components/input/Input';
import "./login.css"
function Loginadmin({ setIslogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 
const handleLogin = async (e) => {
  e.preventDefault();

 if(email == "admin@gmail.com" && password == "1234"){

localStorage.setItem("login_status", "true");
     
     setIslogin(true);
      alert("Login successful");

      navigate("/admin");
 }
 

};
 

  return (
     <div className="main" >
        <div className="logincontiner "  style={{width:"30%"}}>
         <div style={{color:"#f6f6f8ff"}}> <Text content=" LOGIN" /></div><br /><br />
          <form onSubmit={handleLogin}>
            <Input
              type="email"
              name="emailid"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
             
            />

            <br />
            <Input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <br /><br />
            <Button name='Login' />
            
          </form>
        </div>
      </div>
  );
}

export default Loginadmin
