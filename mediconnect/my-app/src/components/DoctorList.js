import React from "react";

function DoctorList({ doctors, title }) {
  return (
    <div>
      <h2>{title}</h2>
      <div className="list">
        {doctors?.map((d) => (
          <div key={d.id} className="card">
            <h3>{d.name}</h3>
            <p>{d.specialty}</p>
            <p>🏥 {d.hospitalName}</p>
            <p>💼 {d.experience}</p>
            <p>💰 ₹{d.fee}</p>
            <p>🕒 {d.slots?.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DoctorList;