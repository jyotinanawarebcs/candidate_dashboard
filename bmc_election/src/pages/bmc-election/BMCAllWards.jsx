import React from "react";
import "./BMCAllWards.css";

const BMCAllWards = () => {
  const wards = Array.from({ length: 227 }, (_, i) => i + 1);

  return (
    <div className="bmc-all-wards-page">
      {/* Header */}
      <div className="bmc-header">
        <h1>
          Brihanmumbai Municipal Corporation (BMC) – All Wards
        </h1>
        <p>
          Explore comprehensive details, candidate profiles, and electoral
          information for every ward in the Mumbai municipality.
        </p>
      </div>

      {/* Quick Resources */}
      <div className="quick-resources">
        <button>Municipal Council directory</button>
        <button>Election voter turnout</button>
        <button>Candidate comparison tools</button>
        <button>Election law resources</button>
        <button>Civic education courses</button>
      </div>

      {/* Wards Grid */}
      <div className="wards-card">
        <div className="wards-grid">
          {wards.map((ward) => (
            <button key={ward} className="ward-btn">
              Ward {ward}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BMCAllWards;
