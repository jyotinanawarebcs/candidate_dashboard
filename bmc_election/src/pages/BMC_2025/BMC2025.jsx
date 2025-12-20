import React from "react";
import "./BMC2025.css";

export default function BMC2025() {
  return (
    <div className="bmc2025-page">

      {/* Header */}
      <div className="bmc2025-header">
        <div className="icon">🏛️</div>
        <h1>Brihanmumbai Municipal Corporation (BMC) <br /> 2025</h1>
        <p>TRANSPARENT GOVERNANCE | VERIFIED DATA | WARD-WISE WINNERS</p>
      </div>

      {/* Exclusive updates */}
      <div className="updates-bar">
        <span>Security Arrangements Tightened for upcoming polls</span>
        <span>Nomination Process Started</span>
        <span>Ward Boundaries Updated</span>
      </div>

      {/* Main Section */}
      <div className="main-grid">

        {/* Map Placeholder */}
        <div className="map-box">
          <div className="map-placeholder">
            <p>HOVERED WARD</p>
            <strong>(BMC) Wards</strong>
          </div>
          <small>Ward boundaries are indicative only</small>
        </div>

        {/* Right Side Cards */}
        <div className="side-cards">

          <div className="card">
            <h3>WARD STATISTICS</h3>
            <p>Total Population <b>12,442,373</b></p>
            <p>SC Population <b>803,236</b></p>
            <p>ST Population <b>129,653</b></p>
            <button className="blue-btn">2017 Election Result</button>
            <button className="gray-btn">List of Corporators</button>
          </div>

          <div className="card">
            <h3>SEAT COUNT</h3>
            <table>
              <tbody>
                <tr><td>Electoral Ward</td><td>227</td></tr>
                <tr><td>1 Seat (per ward)</td><td>227</td></tr>
                <tr className="highlight"><td>Total Seats</td><td>227</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card">
            <h3>ELECTION UPDATES</h3>
            <p>No new alerts at this moment.</p>
          </div>

        </div>
      </div>

      {/* Ward Population Table */}
      <div className="table-section">
        <h2>WARD POPULATION DETAILS</h2>
        <table>
          <thead>
            <tr>
              <th>WARD</th>
              <th>TOTAL POPULATION</th>
              <th>SC POP</th>
              <th>ST POP</th>
              <th>RESERVATION</th>
              <th>PRABHAG</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td><td>49940</td><td>1087</td><td>390</td>
              <td className="obc">OBC Women</td><td>R North</td>
            </tr>
            <tr>
              <td>2</td><td>56016</td><td>1975</td><td>529</td>
              <td className="women">Women</td><td>R North</td>
            </tr>
            <tr>
              <td>3</td><td>57471</td><td>3693</td><td>825</td>
              <td className="general">General</td><td>R North</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Important Dates */}
      <div className="dates-section">
        <h2>IMPORTANT ELECTION DATES</h2>
        <div className="dates-grid">
          <div className="date-card">Start for Nomination<br /><b>23-12-2025</b></div>
          <div className="date-card">Last Date<br /><b>30-12-2025</b></div>
          <div className="date-card">Scrutiny<br /><b>31-12-2025</b></div>
          <div className="date-card">Withdrawal<br /><b>02-01-2026</b></div>
          <div className="date-card highlight">Polling Day<br /><b>15-01-2026</b></div>
          <div className="date-card">Results<br /><b>16-01-2026</b></div>
        </div>
      </div>

      {/* Useful Links */}
      <div className="links-section">
        <h2>USEFUL ELECTION LINKS</h2>
        <div className="links-grid">
          <button>Candidate Registration</button>
          <button>Voter List Search</button>
          <button>Election Commission</button>
          <button>Municipal Corporation</button>
        </div>
      </div>

    </div>
  );
}
