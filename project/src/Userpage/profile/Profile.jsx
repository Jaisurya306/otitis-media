import React, { useEffect, useState } from "react";
import axios from "axios";
import "./profile.css";

const UserProfile = () => {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem("user_id");

    axios.get(`http://127.0.0.1:8000/profile/${userId}`)
      .then(res => {
        setUser(res.data);
      })
      .catch(err => {
        console.error(err);
      });

  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-container">

      <div className="profile-card">

        {/* HEADER */}
        <div className="profile-header">

          <div className="avatar">
            <img src="/user.png" alt="avatar"/>
          </div>

          <div>
            <h2>{user.name}</h2>

            <span className={
              user.diagnosis_status === "Completed"
                ? "status completed"
                : "status pending"
            }>
              {user.diagnosis_status}
            </span>

          </div>

        </div>


        {/* PATIENT INFO */}
        <div className="info-section">

          <h3>Patient Information</h3>

          <div className="info-grid">

            <div>
              <label>Name</label>
              <p>{user.name}</p>
            </div>

            <div>
              <label>Age</label>
              <p>{user.age}</p>
            </div>

            <div>
              <label>Email</label>
              <p>{user.email}</p>
            </div>

            <div>
              <label>Gender</label>
              <p>{user.gender}</p>
            </div>

          </div>

        </div>


        {/* DIAGNOSIS SUMMARY */}

        <div className="diagnosis-box">

          <h3>AI Diagnosis Summary</h3>

          <div className="diagnosis-grid">

            <div className="diag-card">
              <label>Left Ear</label>
              <span className="badge ">
                {user.left_result || "—"}
              </span>
            </div>

            <div className="diag-card">
              <label>Right Ear</label>
              <span className="badge ">
                {user.right_result || "—"}
              </span>
            </div>

            <div className="diag-card">
              <label>Confidence</label>
              <p>{user.confidence || "—"}%</p>
            </div>

            <div className="diag-card">
              <label>Final Diagnosis</label>
              <p>{user.final_result || "—"}</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UserProfile;