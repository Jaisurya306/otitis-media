import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminFeedback.css";

function AdminFeedback() {

  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const res = await axios.get("http://localhost:8000/feedback/all");
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Error loading feedback", err);
    }
  };

  return (
    <div className="admin-feedback-container">
      <h2 className="admin-feedback-title">User Feedback</h2>

      <table className="feedback-table">
        <thead>
          <tr>
            
            <th>User ID</th>
            <th>Correct Result</th>
            <th>Comment</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((fb) => (
            <tr key={fb.id}>
              
              <td>{fb.user_id}</td>
              <td>{fb.result_correct}</td>
              <td>{fb.comment}</td>
              <td>{fb.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default AdminFeedback;