import React, { useEffect, useState } from "react";
import axios from "axios";
import "./history.css";

const DiagnosisHistory = () => {

  const [history, setHistory] = useState([]);

  useEffect(() => {

    const userId = localStorage.getItem("user_id");

    axios.get(`http://127.0.0.1:8000/history/all`)
      .then(res => {
        setHistory(res.data);
      })
      .catch(err => {
        console.error(err);
      });

  }, []);

  return (

    <div className="history-card">

      <h2>Diagnosis History</h2>

      <table className="history-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Left Ear</th>
            <th>Right Ear</th>
            <th>Final Result</th>
            <th>Confidence</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {history.map((h) => (

            <tr key={h.id}>

             
              <td>{h.name}</td>
              <td className={h.left_result === "Normal" ? "normal" : "danger"}>
                {h.left_result}
              </td>

              <td className={h.right_result === "Normal" ? "normal" : "danger"}>
                {h.right_result}
              </td>

              <td className={h.final_result === "Normal" ? "normal" : "danger"}>
                {h.final_result}
              </td>

              <td>
                {h.left_confidence}% / {h.right_confidence}%
              </td>
              <td>{h.date}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default DiagnosisHistory;