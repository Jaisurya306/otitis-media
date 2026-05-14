import React, { useEffect, useState } from "react";
import axios from "axios";
import html2pdf from "html2pdf.js";

import { useParams } from "react-router-dom";

const DiagnosticReport = () => {
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {

  // If admin opens report
  const userId = id ? id : localStorage.getItem("user_id");

  if (!userId) {
    setError("User ID not found");
    return;
  }

  axios
    .get(`http://127.0.0.1:8000/report/${userId}`)
    .then((res) => setReport(res.data))
    .catch((err) => {
      setError(err.response?.data?.detail || err.message);
    });

}, [id]);

  const handleDownload = () => {
    const element = document.getElementById("report-content");
    html2pdf()
      .set({
        margin: [10, 10, 10, 10],
        filename: "Diagnostic_Report.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  if (error) return <p style={{ color: "red", padding: 20 }}>Error: {error}</p>;
  if (!report) return <p style={{ padding: 20 }}>Loading...</p>;

  const isNormal = (val) => val === "Normal";

  return (
    <div style={{ maxWidth: 700, margin: "6rem 12rem", fontFamily: "Arial, sans-serif" }}>

      {/* ── PDF CONTENT (all inline styles so html2pdf captures them) ── */}
      <div id="report-content" style={{
        background: "#fff",
        padding: "36px 40px",
        border: "1px solid #e2e8f0",
        borderRadius: 12,
      }}>

        {/* Header */}
        <div style={{
          borderBottom: "3px solid #1e3a5f",
          paddingBottom: 16, marginBottom: 24,
          display: "flex", justifyContent: "space-between", alignItems: "flex-end"
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 26, color: "#175d69", fontWeight: 800 }}>
              Diagnostic Report
            </h1>
            <p style={{ margin: "4px 0 0", color: "#3f8394", fontSize: 16 }}>
              Otoscopy AI Analysis
            </p>
          </div>
          <div style={{ textAlign: "right", fontSize: 18, color: "#4d8a92" }}>
            <div>{report.dateTime}</div>
          </div>
        </div>

        {/* Patient */}
        <div style={{
          background: "#f8fafc", borderRadius: 8, padding: "12px 16px",
          marginBottom: 24, display: "flex", alignItems: "center", gap: 12
        }}>
          {/* <span style={{ fontSize: 28 }}>👤</span> */}
          <div>
            <div style={{ fontSize: 16, color: "#94b1b8", textTransform: "uppercase", letterSpacing: 1 }}>Patient</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#00695c" }}>{report.patientName}</div>
          </div>
        </div>

        {/* Final Diagnosis banner */}
        <div style={{
          background: report.finalResult?.includes("NORMAL") ? "#f0fdf4" : "#fef2f2",
          border: `2px solid ${report.finalResult?.includes("NORMAL") ? "#86efac" : "#fca5a5"}`,
          borderRadius: 10, padding: "14px 20px", marginBottom: 24, textAlign: "center"
        }}>
          <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
            Final Diagnosis
          </div>
          <div style={{
            fontSize: 20, fontWeight: 800,
            color: report.finalResult?.includes("NORMAL") ? "#166534" : "#991b1b"
          }}>
            {report.finalResult}
          </div>
        </div>

        {/* Ear Results side by side */}
        <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
          {[
            { side: "Left Ear", result: report.leftResult, conf: report.leftConfidence, heatmap: report.leftHeatmap },
            { side: "Right Ear", result: report.rightResult, conf: report.rightConfidence, heatmap: report.rightHeatmap },
          ].map(({ side, result, conf, heatmap }) => (
            <div key={side} style={{
              flex: 1, border: "1px solid #e2e8f0", borderRadius: 10,
              padding: "16px", background: "#fff"
            }}>
              <div style={{
                fontSize: 16, fontWeight: 700, color: "#00695c",
                borderBottom: "1px solid #e2e8f0", paddingBottom: 8, marginBottom: 12
              }}>
                {side}
              </div>

              {/* Result badge */}
              <div style={{ marginBottom: 8 }}>
                <span style={{ fontSize: 16, color: "#338d9b" }}>Result: </span>
                <span style={{
                  display: "inline-block", padding: "3px 10px", borderRadius: 6, fontSize: 16, fontWeight: 700,
                  background: isNormal(result) ? "#dcfce7" : "#fee2e2",
                  color: isNormal(result) ? "#166534" : "#991b1b",
                }}>
                  {result}
                </span>
              </div>

              {/* Confidence bar */}
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 16, color: "#1a8fa3", marginBottom: 4 }}>
                  Confidence: <strong style={{ color: "#1e293b" }}>{conf}%</strong>
                </div>
                <div style={{ height: 8, background: "#e2e8f0", borderRadius: 4 }}>
                  <div style={{
                    height: 8, borderRadius: 4, width: `${conf}%`,
                    background: isNormal(result) ? "#22c55e" : "#ef4444",
                  }} />
                </div>
              </div>

              {/* Heatmap */}
              <img
                src={`data:image/jpeg;base64,${heatmap}`}
                alt={`${side} Heatmap`}
                style={{ width: "100%", borderRadius: 8, border: "1px solid #e2e8f0" }}
              />
              <div style={{ fontSize: 14, color: "#67abc0", textAlign: "center", marginTop: 4 }}>
                 Heatmap
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          borderTop: "1px solid #e2e8f0", paddingTop: 12,
          fontSize: 11, color: "#94a3b8", textAlign: "center"
        }}>
          Generated by Otoscopy AI Diagnostic System · For clinical review only
        </div>
      </div>

      {/* Download button (outside #report-content so it won't appear in PDF) */}
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button
          onClick={handleDownload}
          style={{
            background: "#00695c", color: "#fff", border: "none",
            padding: "12px 32px", borderRadius: 8, fontSize: 15,
            fontWeight: 700, cursor: "pointer",
          }}
        >
          ⬇ Download PDF
        </button>
      </div>
      <button 
      style={{
            background: "#00695c", color: "#fff", border: "none",
            padding: "12px 30px", borderRadius: 8, fontSize: 15,
            fontWeight: 700, cursor: "pointer",
            marginTop: "1rem",marginLeft:"10rem"
          }}
      onClick={() => window.history.back()}>
⬅ Back to Patients
</button>
    </div>
  );
};

export default DiagnosticReport;