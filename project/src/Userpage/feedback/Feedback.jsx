import React, { use, useState } from "react";
import "./feedback.css";
import axios from "axios";

const Feedback = () => {
  const [selected, setSelected] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

 const handleSubmit = async () => {

  const userId = localStorage.getItem("user_id");

  

  if (!selected) {
    alert("Please select Yes or No");
    return;
  }

  try {

    const payload = {
      user_id: Number(userId),
      result_correct: selected,
      comment: comment
    };

    

    await axios.post("http://localhost:8000/feedback/submit", payload);

    setSubmitted(true);
     alert("Feedback submitted successfully");
  } catch (error) {
    console.log("Backend error:", error.response?.data);
  }
};

  return (
    <div className="cardfeed">

      {!submitted ? (
        <>
          <h2>Clinician Feedback</h2>

          <p>Is the diagnosis correct?</p>

          <div className="radio-group">

            <label>
              <input
                type="radio"
                value="yes"
                checked={selected === "yes"}
                onChange={(e) => setSelected(e.target.value)}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                value="no"
                checked={selected === "no"}
                onChange={(e) => setSelected(e.target.value)}
              />
              No
            </label>

          </div>

          <p>Comments:</p>

          <textarea
            placeholder="Enter comments..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button className="start-btn" onClick={handleSubmit}>
            Submit Feedback
          </button>

        </>
      ) : (
        <>
          <h2>Thank You </h2>
          <p>Feedback Submitted Successfully</p>
        </>
      )}

    </div>
  );
};

export default Feedback;