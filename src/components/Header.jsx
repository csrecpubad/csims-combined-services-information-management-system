
import React from "react";
import GovernmentLogo from "../../public/header.png";

function Header() {
  return (
    <header className="main-header">
      <div className="header-container">
        <div className="ministry-brand">
          <div className="ministry-logo">
            <img src={GovernmentLogo} alt="Government Logo" />
          </div>
          <div className="ministry-details">
            <h1>Ministry of Public Administration
             <br/> Provincial Councils and Local Government</h1>
            <span>Democratic Socialist Republic of Sri Lanka</span>
          </div>
        </div>

        <div className="header-divider"></div>

        <div className="division-title">
          <span className="division-label">OFFICIAL PORTAL</span>
          <h2>Combined Services Information Management System (CSIMS)</h2>
          <p>Recruitment and Examination Division</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
