import "./CandidateProfile.css";

export default function CandidateProfile() {
  return (
    <div className="candidate-page">

      {/* ===== TITLE ===== */}
      <div className="page-title">
        <div className="title-icon">🏛️</div>
        <h1>
          Tejasvee Abhishek Ghosalkar – Brihanmumbai Municipal Corporation (BMC)
          Election 2017
        </h1>
      </div>

      {/* ===== BREADCRUMB ===== */}
      <div className="breadcrumb">
        🏠 Home / Brihanmumbai Municipal Corporation (BMC) / Ward No. 1
      </div>

      {/* ===== PROFILE CARD ===== */}
      <div className="profile-card">

        {/* LEFT */}
        <div className="profile-left">
          <h2>Tejasvee Abhishek Ghosalkar</h2>
          <p className="subtitle">Candidate Profile</p>

          <div className="info-grid">
            <div>
              <span>CITY</span>
              <strong>Mumbai City</strong>
            </div>

            <div>
              <span>ELECTION YEAR</span>
              <strong>2017</strong>
            </div>

            <div>
              <span>WARD AREA</span>
              <strong>PRABHAG NO 1 - 1</strong>
            </div>

            <div>
              <span>TOTAL VOTES</span>
              <strong>4,913</strong>
            </div>
          </div>

          <div className="result">
            <span>RESULT</span>
            <span className="winner">🏆 Winner</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="profile-right">
          <div className="side-card">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/4b/Shiv_Sena_logo.png"
              alt="Shivsena"
            />
            <p>Shivsena</p>
          </div>

          <div className="side-card">
            <h3>1</h3>
            <p>WARD NO.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
