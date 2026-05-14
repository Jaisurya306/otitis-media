import React, { useState } from "react";
import "./diagnosis.css";
import axios from "axios";
import { Link } from "react-router-dom";

const ResultPage = () => {

  const [showResult, setShowResult] = useState(false);

  const [leftResult, setLeftResult] = useState("");
  const [leftConfidence, setLeftConfidence] = useState("");

  const [rightResult, setRightResult] = useState("");
  const [rightConfidence, setRightConfidence] = useState("");

  const [finalResult, setFinalResult] = useState("");
const [leftImage, setLeftImage] = useState("");
const [rightImage, setRightImage] = useState("");
const [leftHeatmap, setLeftHeatmap] = useState("");
const [rightHeatmap, setRightHeatmap] = useState("");
  const handleStart = async () => {

    const image_id = localStorage.getItem("image_id");

    if(!image_id){
      alert("No uploaded image found");
      return;
    }

    try{
      const res = await axios.get(`http://127.0.0.1:8000/diagnosis/predict/${image_id}`);

      const left = res.data.left_ear.result;
      const right = res.data.right_ear.result;

      setLeftResult(left);
      setLeftConfidence(res.data.left_ear.confidence);
      
      setRightResult(right);
      setRightConfidence(res.data.right_ear.confidence);
        setLeftImage(res.data.left_ear.image);
       setRightImage(res.data.right_ear.image);
       
       setLeftHeatmap(res.data.left_ear.heatmap);
      setRightHeatmap(res.data.right_ear.heatmap);

    
      if(left === "Otitis Media" || right === "Otitis Media"){
        setFinalResult("OTITIS MEDIA DETECTED");
      }else{
        setFinalResult("NORMAL");
      }

      setShowResult(true);

    }catch(err){
      console.error(err);
      alert("Prediction failed");
    }
  };

  if(leftConfidence >= 80 || rightConfidence >= 80){
    alert(`⚠️ Medical Alert \n

The AI analysis suggests a potentially serious Otitis Media condition.
Immediate consultation with a qualified healthcare professional is strongly advised.

This AI result is for screening purposes only and should not replace clinical diagnosis.`);
  }
  else if(leftConfidence >= 60 || rightConfidence >= 60){
    alert(`⚠️ Serious ear infection detected. Please visit a doctor immediately.`)
  }
const handleSave = async () => {

  const user_id = localStorage.getItem("user_id");
  const image_id = localStorage.getItem("image_id");

  if(!user_id || !image_id){
    alert("User or Image missing");
    return;
  }

  try{
    const res = await axios.post("http://127.0.0.1:8000/diagnosis/save", {
      user_id: Number(user_id),
      image_id: Number(image_id),
      left: leftResult,
      right: rightResult,
      left_confi: Number(leftConfidence),
      right_confi: Number(rightConfidence),
      final: finalResult
    });
  
    
    alert("Saved Successfully");

  }catch(err){
    console.log(err);
    alert("Save Failed");
  }
};
  
  return (
    <div className="card">

      {!showResult ? (
        <div className="emptydiag">
          <h2>Diagnosis Result</h2>

          <div className="empty-box">
            <p>No Diagnosis Yet</p>
          </div>

          <button className="start-btn primary" onClick={handleStart}>
            Start Diagnosis
          </button>
        </div>
      ) : (
        <>
          <h2>Diagnosis Result</h2>

          <h3 className={finalResult === "NORMAL" ? "green" : "red"}>
  Final Result: {finalResult}
</h3>

          <hr/>

          <h4>Left Ear:  <span className={leftResult === "Normal" ? "green" : "red"}>
    {leftResult}
  </span></h4>
          <p>Confidence: <span className="per">{leftConfidence}%</span></p>

          <h4>Right Ear:  <span className={rightResult === "Normal" ? "green" : "red"}>
    {rightResult}
  </span></h4>
          <p>Confidence: <span className="per">{rightConfidence}%</span></p>

          <div className="result-images">
            <div className="image-box">
  <p>Left Ear</p>
  <img src={`data:image/jpeg;base64,${leftImage}`} alt="left"/>
</div>

<div className="image-box">
  <p>Right Ear</p>
  <img src={`data:image/jpeg;base64,${rightImage}`} alt="right"/>
</div>

            <div className="image-box heatmap">
  <p>Left Heatmap</p>
  <img src={`data:image/jpeg;base64,${leftHeatmap}`} />
</div>

<div className="image-box heatmap">
  <p>Right Heatmap</p>
  <img src={`data:image/jpeg;base64,${rightHeatmap}`} />
</div>
          </div>

         <button className="secondary start-btn" onClick={handleSave}>
  Save Result
</button>

          <br /><br />

          <Link to="feedback">
            <button className="secondary start-btn">
              Provide Feedback
            </button>
          </Link>
        </>
      )}

    </div>
  );
};

export default ResultPage;