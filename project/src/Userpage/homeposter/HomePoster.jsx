import React from "react";
import { useNavigate } from "react-router-dom";
import "./homePoster.css";

function HomePoster() {

  const navigate = useNavigate();

  return (
    <div className="poster-container">

      <div className="overlay">

        <h1 className="title">
          AI Based Otitis Media Diagnosis
        </h1>

        <p className="tagline">
          Early Detection of Ear Infection using Explainable AI
        </p>

        <button 
          className="start-btn"
          onClick={() => navigate("/user/upload")}
        >
          Start Diagnosis
        </button>

      </div>

    </div>
  );
}

export default HomePoster;
