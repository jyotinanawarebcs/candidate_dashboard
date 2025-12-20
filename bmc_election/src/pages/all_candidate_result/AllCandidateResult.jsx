import React from "react";
import "./AllCandidateResult.css";

export default function CorporatorsList() {
  const data = [
    { ward_no: 1, name: "TEJASVEE ABHISHEK GHOSALKAR", party: "Shivsena", votes: 4913 },
    { ward_no: 2, name: "JAGDISH KARUNASHANKAR OZA", party: "Bhartiya Janata Party", votes: 10719 },
    { ward_no: 3, name: "BALKRISHNA JAYSING BIRD", party: "Shivsena", votes: 5193 },
    { ward_no: 4, name: "SUJATA UDESH PATEKAR", party: "Shivsena", votes: 11078 },
    { ward_no: 5, name: "SANJAY SHANKAR GHADI", party: "Shivsena", votes: 11659 },
    { ward_no: 6, name: "HARSHAD PRAKASH KARKAR", party: "Shivsena", votes: 11355 },
    { ward_no: 7, name: "Sheetal Mukesh Mhatre", party: "Shivsena", votes: 8205 },
    { ward_no: 8, name: "Harish Ravji Chheda", party: "Bhartiya Janata Party", votes: 8534 },
    { ward_no: 9, name: "SWETA SHARAD KORGAONKAR", party: "Indian National Congress", votes: 9654 },
    { ward_no: 10, name: "Jitendra Ambalal Patel", party: "Bhartiya Janata Party", votes: 15585 },
    { ward_no: 11, name: "Riddhi Bhaskar Khursange", party: "Shivsena", votes: 13856 },
    { ward_no: 12, name: "GEETA SANJAY SINGHAN", party: "Shivsena", votes: 9085 },
    { ward_no: 13, name: "Vidyarthi Balister Singh", party: "Bhartiya Janata Party", votes: 13113 },
    { ward_no: 14, name: "Asawari Anil Patil", party: "Bhartiya Janata Party", votes: 8321 },
    { ward_no: 15, name: "PRAVIN RIKHAVCHAND SHAH", party: "Bhartiya Janata Party", votes: 22860 },
    { ward_no: 16, name: "Anjali Arun Khedkar", party: "Bhartiya Janata Party", votes: 9465 },
    { ward_no: 17, name: "BINA PARESH DOSHI", party: "Bhartiya Janata Party", votes: 14414 },
    { ward_no: 18, name: "Sandhya Vipul Doshi", party: "Shivsena", votes: 9815 },
    { ward_no: 19, name: "Shubhada Subhash Gudekar", party: "Shivsena", votes: 10817 },
    { ward_no: 20, name: "DEEPAK PARSHURAM TAWDE", party: "Bhartiya Janata Party", votes: 6856 },
  ];

  return (
    <div className="corp-page">
      <h1 className="corp-title">
        Brihanmumbai Municipal Corporation (BMC) – List of Corporators
        <span> (2017 Election Result)</span>
      </h1>

      <div className="corp-actions">
        <button>2025 Election</button>
        <button>2017 Election Result - Ward Wise</button>
        <button className="active">List of Corporators</button>
      </div>

      <div className="corp-table-box">
        <table>
          <thead>
            <tr>
              <th>SR NO</th>
              <th>WARD NO</th>
              <th>CANDIDATE NAME</th>
              <th>PARTY</th>
              <th>TOTAL VOTES</th>
            </tr>
          </thead>
          <tbody>
            {data.map((c, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{c.ward_no}</td>
                <td className="corp-link">{c.name}</td>
                <td>{c.party}</td>
                <td>{c.votes.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="corp-pagination">
        <button>Previous</button>
        <span className="active">1</span>
        <span>2</span>
        <span>3</span>
        <button>Next</button>
      </div>
    </div>
  );
}
