// import React from "react";
// import "./AllCandidate.css";

// const candidates = [
//   {
//     rank: 1,
//     name: "TEJASVEE ABHISHEK GHOSALKAR",
//     party: "Shivsena",
//     votes: "4913 (34.01 %)",
//     status: "Winner",
//   },
//   {
//     rank: 2,
//     name: "REKHA RAMPRAKASH YADAV",
//     party: "Independent",
//     votes: "3089 (21.38 %)",
//     status: "Trailing (-1824)",
//   },
//   {
//     rank: 3,
//     name: "Sheetal Ashok Mhatre",
//     party: "Indian National Congress",
//     votes: "2719 (18.82 %)",
//   },
//   {
//     rank: 4,
//     name: "Suchi Dinbandhu Yadav",
//     party: "Bharatiya Janata Party",
//     votes: "2584 (17.88 %)",
//   },
//   {
//     rank: 5,
//     name: "KIRAN RAMPRATAP CHAUDHARY",
//     party: "Independent",
//     votes: "283 (1.96 %)",
//   },
//   {
//     rank: 6,
//     name: "NOTA",
//     party: "",
//     votes: "207 (1.43 %)",
//     status: "NOTA",
//   },
//   {
//     rank: 7,
//     name: "Jyoti Baban Wadekar",
//     party: "Maharashtra Navnirman Sena",
//     votes: "179 (1.24 %)",
//   },
//   {
//     rank: 8,
//     name: "LAXMI SHANKAR KUNCHIKORVE",
//     party: "Bahujan Samaj Party",
//     votes: "130 (0.90 %)",
//   },
//   {
//     rank: 9,
//     name: "NISHA CHANDRAKANT MISHRA",
//     party: "Independent",
//     votes: "127 (0.88 %)",
//   },
//   {
//     rank: 10,
//     name: "KAMRUNISHA ABDUL QUREISHI",
//     party: "Samajwadi Party",
//     votes: "101 (0.70 %)",
//   },
//   {
//     rank: 11,
//     name: "Sangeeta Raviraj Salve",
//     party: "Independent",
//     votes: "84 (0.58 %)",
//   },
//   {
//     rank: 12,
//     name: "Saritadevi Vijay Pandey",
//     party: "Nationalist Congress Party",
//     votes: "29 (0.20 %)",
//   },
// ];

// export default function AllCandidate() {
//   return (
//     <div className="ac-container">
//       <div className="ac-top-btn">
//         View the List of Corporators in Brihanmumbai Municipal Corporation (BMC)
//         Election 2017
//       </div>

//       <h2 className="ac-title">All Candidates from Same Ward & Seat</h2>

//       <div className="ac-table-box">
//         <table>
//           <thead>
//             <tr>
//               <th>RANK</th>
//               <th>CANDIDATE</th>
//               <th>PARTY</th>
//               <th>TOTAL VOTES</th>
//               <th>STATUS</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.map((c, i) => (
//               <tr key={i}>
//                 <td>{c.rank}</td>
//                 <td className="ac-link">{c.name}</td>
//                 <td>{c.party}</td>
//                 <td>{c.votes}</td>
//                 <td>
//                   {c.status === "Winner" && (
//                     <span className="ac-winner">🏆 Winner</span>
//                   )}
//                   {c.status?.includes("Trailing") && (
//                     <span className="ac-trailing">{c.status}</span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="ac-info-card">
//         <strong>Tejasvee Abhishek Ghosalkar</strong> has won the BMC Election
//         2017 from <strong>Ward No. 1</strong> securing
//         <strong> 4,913 votes</strong>.
//       </div>
//     </div>
//   );
// }


// AllCandidateResult.jsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./AllCandidate.css";

export default function CorporatorsList() {
  const location = useLocation();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wardNumber, setWardNumber] = useState(1);
  const [error, setError] = useState(null);

  // Get ward number from URL query parameter
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const ward = queryParams.get('ward');
    if (ward) {
      const wardNum = parseInt(ward);
      if (!isNaN(wardNum) && wardNum >= 1) {
        setWardNumber(wardNum);
      }
    }
  }, [location.search]);

  // Fetch candidates data from API
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8000/api/candidates/ward/?ward=${wardNumber}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch data for ward ${wardNumber}`);
        }
        
        const data = await response.json();
        setCandidates(data.candidates || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching candidates:", err);
        setError(err.message);
        setCandidates([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, [wardNumber]);

  // Sample static data as fallback
  const staticData = [
    { rank: 1, name: "TEJASVEE ABHISHEK GHOSALKAR", party: "Shivsena", total_votes: 4913, status: "Winner" },
    { rank: 2, name: "REKHA RAMPRAKASH YADAV", party: "Independent", total_votes: 3089, status: "Trailing" },
    { rank: 3, name: "Sheetal Ashok Mhatre", party: "Indian National Congress", total_votes: 2719, status: "Lost" },
    { rank: 4, name: "Suchi Dinbandhu Yadav", party: "Bharatiya Janata Party", total_votes: 2584, status: "Lost" },
    { rank: 5, name: "KIRAN RAMPRATAP CHAUDHARY", party: "Independent", total_votes: 283, status: "Lost" },
    { rank: 6, name: "NOTA", party: "", total_votes: 207, status: "Lost" },
    { rank: 7, name: "Jyoti Baban Wadekar", party: "Maharashtra Navnirman Sena", total_votes: 179, status: "Lost" },
    { rank: 8, name: "LAXMI SHANKAR KUNCHIKORVE", party: "Bahujan Samaj Party", total_votes: 130, status: "Lost" },
    { rank: 9, name: "NISHA CHANDRAKANT MISHRA", party: "Independent", total_votes: 127, status: "Lost" },
    { rank: 10, name: "KAMRUNISHA ABDUL QUREISHI", party: "Samajwadi Party", total_votes: 101, status: "Lost" },
    { rank: 11, name: "Sangeeta Raviraj Salve", party: "Independent", total_votes: 84, status: "Lost" },
    { rank: 12, name: "Saritadevi Vijay Pandey", party: "Nationalist Congress Party", total_votes: 29, status: "Lost" },
  ];

  // Use API data or fallback to static data
  const displayData = candidates.length > 0 ? candidates : staticData;

  const handlePrevWard = () => {
    if (wardNumber > 1) {
      setWardNumber(wardNumber - 1);
    }
  };

  const handleNextWard = () => {
    setWardNumber(wardNumber + 1);
  };

  return (
    <div className="corp-page">
      <h1 className="corp-title">
        Brihanmumbai Municipal Corporation (BMC) – List of Corporators
        <span> (2017 Election Result - Ward {wardNumber})</span>
      </h1>

      <div className="corp-actions">
        <button>2025 Election</button>
        <button>2017 Election Result - Ward Wise</button>
        <button className="active">List of Corporators</button>
      </div>

      {loading && <div className="loading">Loading candidates for Ward {wardNumber}...</div>}
      
      {error && (
        <div className="error">
          Error: {error}. Showing sample data.
        </div>
      )}

      <div className="corp-table-box">
        <table>
          <thead>
            <tr>
              <th>RANK</th>
              <th>CANDIDATE NAME</th>
              <th>PARTY</th>
              <th>TOTAL VOTES</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {displayData.map((candidate, index) => (
              <tr key={index}>
                <td>{candidate.rank}</td>
                <td className="corp-link">{candidate.name}</td>
                <td>{candidate.party || 'Independent'}</td>
                <td>{candidate.total_votes.toLocaleString()}</td>
                <td>
                  {candidate.status === 'Winner' ? '🏆 Winner' : 
                   candidate.status === 'Trailing' ? 'Trailing' : 'Lost'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="corp-pagination">
        <button onClick={handlePrevWard} disabled={wardNumber <= 1}>
          Previous Ward
        </button>
        <span className="active">Ward {wardNumber}</span>
        <button onClick={handleNextWard}>
          Next Ward
        </button>
      </div>
    </div>
  );
}