import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import "./reg.css";
import Button from "../../components/button/Button";
import Input from "../../components/input/Input";

function Signupuser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    age:"",
    gender:"",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/signup",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.data.success) {
        alert("Registration successful!");
        navigate("/user");
      }
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.detail ||
          "Server not reachable (FastAPI not running)"
      );
    }
  };

  return (
    <div className="main signupbg">
      <div className="logincontiner signupbgcard" style={{ width: "30%" }}>
        <h1 style={{ color: "#edf0f7ff" }}>SIGN UP</h1>

        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          <Input
            type="email"
            name="email"
            placeholder="Email Id"
            value={formData.email}
            onChange={handleChange}
          />

          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <Input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
          />
           
      <div className="genderbox">
          <label className="gen">Gender :</label>

  <label>
    <input
      type="radio"
      name="gender"
      value="Male"
      checked={formData.gender === "Male"}
      onChange={handleChange}
    /> Male
  </label>

  <label style={{ marginLeft: "15px" }}>
    <input
      type="radio"
      name="gender"
      value="Female"
      checked={formData.gender === "Female"}
      onChange={handleChange}
    /> Female
  </label>
   
</div>

         <br />

          <Button name="Sign up" />

          <p>
            <Link to="/user">
              <span>Go to login</span>
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signupuser;
