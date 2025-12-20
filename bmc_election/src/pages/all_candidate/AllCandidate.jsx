import React from "react";
import "./AllCandidate.css";

const candidates = [
  {
    rank: 1,
    name: "TEJASVEE ABHISHEK GHOSALKAR",
    party: "Shivsena",
    votes: "4913 (34.01 %)",
    status: "Winner",
  },
  {
    rank: 2,
    name: "REKHA RAMPRAKASH YADAV",
    party: "Independent",
    votes: "3089 (21.38 %)",
    status: "Trailing (-1824)",
  },
  {
    rank: 3,
    name: "Sheetal Ashok Mhatre",
    party: "Indian National Congress",
    votes: "2719 (18.82 %)",
  },
  {
    rank: 4,
    name: "Suchi Dinbandhu Yadav",
    party: "Bharatiya Janata Party",
    votes: "2584 (17.88 %)",
  },
  {
    rank: 5,
    name: "KIRAN RAMPRATAP CHAUDHARY",
    party: "Independent",
    votes: "283 (1.96 %)",
  },
  {
    rank: 6,
    name: "NOTA",
    party: "",
    votes: "207 (1.43 %)",
    status: "NOTA",
  },
  {
    rank: 7,
    name: "Jyoti Baban Wadekar",
    party: "Maharashtra Navnirman Sena",
    votes: "179 (1.24 %)",
  },
  {
    rank: 8,
    name: "LAXMI SHANKAR KUNCHIKORVE",
    party: "Bahujan Samaj Party",
    votes: "130 (0.90 %)",
  },
  {
    rank: 9,
    name: "NISHA CHANDRAKANT MISHRA",
    party: "Independent",
    votes: "127 (0.88 %)",
  },
  {
    rank: 10,
    name: "KAMRUNISHA ABDUL QUREISHI",
    party: "Samajwadi Party",
    votes: "101 (0.70 %)",
  },
  {
    rank: 11,
    name: "Sangeeta Raviraj Salve",
    party: "Independent",
    votes: "84 (0.58 %)",
  },
  {
    rank: 12,
    name: "Saritadevi Vijay Pandey",
    party: "Nationalist Congress Party",
    votes: "29 (0.20 %)",
  },
];

export default function AllCandidate() {
  return (
    <div className="ac-container">
      <div className="ac-top-btn">
        View the List of Corporators in Brihanmumbai Municipal Corporation (BMC)
        Election 2017
      </div>

      <h2 className="ac-title">All Candidates from Same Ward & Seat</h2>

      <div className="ac-table-box">
        <table>
          <thead>
            <tr>
              <th>RANK</th>
              <th>CANDIDATE</th>
              <th>PARTY</th>
              <th>TOTAL VOTES</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((c, i) => (
              <tr key={i}>
                <td>{c.rank}</td>
                <td className="ac-link">{c.name}</td>
                <td>{c.party}</td>
                <td>{c.votes}</td>
                <td>
                  {c.status === "Winner" && (
                    <span className="ac-winner">🏆 Winner</span>
                  )}
                  {c.status?.includes("Trailing") && (
                    <span className="ac-trailing">{c.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="ac-info-card">
        <strong>Tejasvee Abhishek Ghosalkar</strong> has won the BMC Election
        2017 from <strong>Ward No. 1</strong> securing
        <strong> 4,913 votes</strong>.
      </div>
    </div>
  );
}
