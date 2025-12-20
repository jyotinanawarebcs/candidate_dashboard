import React from "react";
import { FiDownload } from "react-icons/fi";
import { NavLink } from "react-router-dom"; // 👈 Import NavLink
import "./SideBar.css";

export default function Sidebar({ isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2>BMC Elections</h2>
        <p>Analytics Dashboard</p>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <NavLink to="/" end activeclassname="active">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/candidate-overview" activeclassname="active">
              Candidate Overview
            </NavLink>
          </li>
          <li>
            <NavLink to="/candidate-dashboard" activeclassname="active">
              Candidate Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/voters-persona" activeclassname="active">
              Voters Persona
            </NavLink>
          </li>
          <li>
            <NavLink to="/candidate-dashboard1" activeclassname="active">
              Candidate_Boothtable
            </NavLink>
          </li>
          <li>
            <NavLink to="/candidate-comparison" activeclassname="active">
              Candidate_Comparison
            </NavLink>
          </li>
          <li>
            <NavLink to="/voters-list" activeclassname="active">
              Voters_List
            </NavLink>
          </li>
          <li>
            <NavLink to="/map" activeclassname="active">
              Map
            </NavLink>
          </li>
          <li>
            <NavLink to="/all-wards" activeclassname="active">
              BMC_Wards
            </NavLink>
          </li>
          <li>
            <NavLink to="/all-candidate" activeclassname="active">
              All Candidate
            </NavLink>
          </li>
          <li>
            <NavLink to="/all-candidate-result" activeclassname="active">
              Election Result List
            </NavLink>
          </li>
          <li>
            <NavLink to="/bmc-2025" activeclassname="active">
              BMC 2025
            </NavLink>
          </li>
          <li>
            <NavLink to="/candidate-profile" activeclassname="active">
              candidate Profile
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="export-btn">
          <FiDownload /> Export Data
        </button>
        <div className="help-links">
          <p>Help</p>
          <p>Logout</p>
        </div>
      </div>
    </aside>
  );
}
