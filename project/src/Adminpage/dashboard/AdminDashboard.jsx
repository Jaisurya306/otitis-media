import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {

  const [patientCount, setPatientCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);

  useEffect(() => {
    loadCounts();
  }, []);

  const loadCounts = async () => {
  try {

    const patientRes = await axios.get(
      "http://localhost:8000/dashboard/patients-count"
    );

    const feedbackRes = await axios.get(
      "http://localhost:8000/dashboard/feedback-count"
    );

    setPatientCount(patientRes.data.count);
    setFeedbackCount(feedbackRes.data.count);

  } catch (error) {
    console.error("Error loading dashboard data", error);
  }
};

  return (
    <div className="dashboard-container">

     

      <div className="dashboard-cards">

        <div className="dashcard patients">
          <h3>Total Patients</h3>
          <p>{patientCount}</p>
        </div>

        <div className="dashcard feedback">
          <h3>Total Feedback</h3>
          <p>{feedbackCount}</p>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;