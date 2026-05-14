import React, { useState } from "react";
import "./upload.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Upload() {
  const navigate = useNavigate();

  const [leftImage, setLeftImage] = useState(null);
  const [rightImage, setRightImage] = useState(null);

  const [leftPreview, setLeftPreview] = useState(null);
  const [rightPreview, setRightPreview] = useState(null);

  // LEFT IMAGE
  const handleLeftChange = (e) => {
    const file = e.target.files[0];
    setLeftImage(file);

    if (file) {
      setLeftPreview(URL.createObjectURL(file));
    }
  };

  // RIGHT IMAGE
  const handleRightChange = (e) => {
    const file = e.target.files[0];
    setRightImage(file);

    if (file) {
      setRightPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
  if (!leftImage || !rightImage) {
    alert("Please upload both Left and Right ear images");
    return;
  }

  try {
    const formData = new FormData();
    formData.append("user_id", Number(localStorage.getItem("user_id")));
    formData.append("left_ear", leftImage);
    formData.append("right_ear", rightImage);

   const res = await axios.post(
  "http://127.0.0.1:8000/image/upload",
  formData
);

    alert("Images uploaded successfully ");

   

    // store image id for diagnosis page later
    localStorage.setItem("image_id", res.data.id);

  

  } catch (error) {
    console.error(error);
    alert("Upload failed ");
  }
};

  return (
    <div className="upload-container">
      <div className="upload-card">

        <h2>Upload Otoscopy Images</h2>

        {/* Upload Section */}
        <div className="upload-row">

          {/* LEFT EAR */}
          <div className="ear-box">
            <h4>Left Ear</h4>
            <input type="file" accept="image/*" onChange={handleLeftChange} />

            <div className="preview-box">
              {leftPreview ? (
                <img src={leftPreview} alt="Left Ear" />
              ) : (
                <span>No Image</span>
              )}
            </div>
          </div>

          {/* RIGHT EAR */}
          <div className="ear-box">
            <h4>Right Ear</h4>
            <input type="file" accept="image/*" onChange={handleRightChange} />

            <div className="preview-box">
              {rightPreview ? (
                <img src={rightPreview} alt="Right Ear" />
              ) : (
                <span>No Image</span>
              )}
            </div>
          </div>

        </div>

        {/* Buttons */}
        <div className="btn-group">
          <button className="submit-btn" onClick={handleSubmit}>
            Submit for Diagnosis
          </button>

          <button className="back-btn" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>

      </div>
    </div>
  );
}

export default Upload;
