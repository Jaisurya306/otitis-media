import React, { useEffect, useState } from "react";
import axios from "axios";
import "./admin.css";

import { useNavigate } from "react-router-dom";

const AdminPatients = () => {

  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/admin/patients")
      .then(res => setPatients(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleView = (id) => {
    navigate(`/admin/report/${id}`);
  };

  return (
    <div className="admin-card">

      <h2>Patients List</h2>

      <table className="patients-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Status</th>
            <th>Report</th>
          </tr>
        </thead>

        <tbody>

          {patients.map((p) => (

            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>

              <td>
                <span className={
                  p.diagnosis_status === "Completed"
                    ? "status done"
                    : "status pending"
                }>
                  {p.diagnosis_status}
                </span>
              </td>

              <td>
               <button
  className="view-btn"
  onClick={() => handleView(p.id)}
>
  View
</button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default AdminPatients;