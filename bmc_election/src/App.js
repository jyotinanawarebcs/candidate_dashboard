// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Candidate_Dash from "./pages/candidate_dashboard/Candidate_Dash";
import Candidate_Overview from "./pages/candidate-overview/Candidate_Overview";
import VoterPersonaDashboard from "./pages/voters-persona/VotersPersonalDashboard";
import CandidateDashboard1 from "./pages/candidates_boothtable/Candidate_Boothtable";
import CandidateComparison from "./pages/candidate-comparison/Candidate_Comparison";
import VoterDetails from "./pages/Voters_details/Voters-details";
import FamilyList from "./pages/voters-family/Voters-Family";
import VoterList from "./pages/voters-list/Voters-List";
import VoterDetail from "./pages/Voters_details/Voters-details";
import Map from "./pages/map-page/map";

//new imports
import BMCAllWards from "./pages/bmc-election/BMCAllWards";
import AllCandidate from "./pages/all_candidate/AllCandidate";
import AllCandidateResult from "./pages/all_candidate_result/AllCandidateResult";
import BMC2025 from "./pages/BMC_2025/BMC2025";
import CandidateProfile from "./pages/candidate-profile/CandidateProfile";




function App() {
  return (
    <Router>
      <div>
        <nav>
          {/* <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/dashboard">Candidate_dash</Link></li>
            <li><Link to="/dashboard">Candidate_dash</Link></li>

          </ul> */}
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/candidate-dashboard" element={<Candidate_Dash />} />
          <Route path="/candidate-overview" element={<Candidate_Overview />} />
          <Route path="/voters-persona" element={<VoterPersonaDashboard />} />
          <Route path="/candidate-dashboard1" element={<CandidateDashboard1 />} />
          <Route path="/candidate-comparison" element={<CandidateComparison />} />
          <Route path="/voters-dashboard" element={<VoterDetails />} />
          <Route path="/voters-family" element={<FamilyList />} />
          <Route path="/voters-list" element={<VoterList />} />
          <Route path="/voters-details" element={<VoterDetail />} />
          <Route path="/map" element={<Map />} />
            {/* NEW ROUTE */}
          <Route path="/all-wards" element={<BMCAllWards />} />
          <Route path="/all-candidate" element={<AllCandidate />} />
          <Route path="/all-candidate-result" element={<AllCandidateResult />} />
          <Route path="/bmc-2025" element={<BMC2025 />} />
          <Route path="/candidate-profile" element={<CandidateProfile />} />

          
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
