import React, { useState, useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Landing from "./Landing_page/Landing";
import Login from "./Userpage/login/Login";
import Home from "./Userpage/home/Home";
import Signupuser from "./Userpage/Registor/Register"
import Upload from "./Userpage/upload/Upload";
import ResultPage from "./Userpage/diagnosis/Diagnosis";
import Feedback from "./Userpage/feedback/Feedback";
import DiagnosticReport from "./Userpage/report/Report";
import UserProfile from "./Userpage/profile/Profile";
import AiChat from "./Userpage/chatbot/Chatbot";
import HomePoster from "./Userpage/homeposter/HomePoster";
import Loginadmin from "./Adminpage/login/Login";
import Admin_home from "./Adminpage/Adminhome/Adminhome";
import AdminPatients from "./Adminpage/patientlist/AdminPatients";
import DiagnosisHistory from "./Adminpage/history/DiagnosisHistory";
import AdminFeedback from "./Adminpage/adminfeedback/AdminFeedback";
import AdminDashboard from "./Adminpage/dashboard/AdminDashboard";
function Display() {
  const [islogin, setIslogin] = useState(false);

  // Run only once when app loads
  useEffect(() => {
    let loginStatus = localStorage.getItem("login_status");

    if (!loginStatus) {
      localStorage.setItem("login_status", "false");
      setIslogin(false);
    } else {
      setIslogin(loginStatus === "true");
    }
  }, []); 

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signupuser/>}/>
<Route
        path="/admin"
        element={
          islogin ? (
            <Admin_home setIslogin={setIslogin} />
          ) : (
            <Loginadmin setIslogin={setIslogin} />
          )
        }
      >
       
        <Route path="patients" element={<AdminPatients/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/admin/report/:id" element={<DiagnosticReport />} />
       <Route path="history" element={<DiagnosisHistory/>} />
       <Route path="admin-feedback" element={<AdminFeedback/>} />
      </Route>

      <Route
        path="/user"
        element={
          islogin ? (
            <Home setIslogin={setIslogin} />
          ) : (
            <Login setIslogin={setIslogin} />
          )
        }
      >
       
        <Route path="/user" element={<HomePoster/>}/>
        <Route path="upload" element={<Upload/>}/>
        <Route path="diagnosis" element={<ResultPage/>}/>
        <Route path="report" element={<DiagnosticReport/>}/>
        <Route path="profile" element={<UserProfile/>}/>
        <Route path="chatbot" element={<AiChat/>}/>
        <Route path="/user/diagnosis/feedback" element={<Feedback/>}/>
      </Route>
    </Routes>
  );
}

export default Display;
