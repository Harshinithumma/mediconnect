import React from "react";

function HospitalList({ hospitals, onSelect }) {
  return (
    <div>
      <h2>Hospitals</h2>
      <div className="list">
        {hospitals?.map((h) => (
          <div
            key={h.id}
            className="card"
            onClick={() => onSelect(h.name)}
          >
            <h3>{h.name}</h3>
            <p>{h.address}</p>
            <p>⭐ {h.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HospitalList;