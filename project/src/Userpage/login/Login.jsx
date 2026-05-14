import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Button from '../../components/button/Button';
import Text from '../../components/text/Text'
import Input from '../../components/input/Input';
import "./login.css"
function Login({ setIslogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 
const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://127.0.0.1:8000/login", {
      email,
      password
    });

    if (res.data.message === "Login successful") {

      localStorage.setItem("login_status", "true");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("user_id", res.data.user.id);

   
      setIslogin(true);
      alert("Login successful");

      navigate("/user");
    }

  } catch (error) {
    alert(error.response?.data?.detail || "Login Failed");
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
            <p>
              New user? <Link to="/signup">Create an account</Link>
            </p>
          </form>
        </div>
      </div>
  );
}

export default Login
