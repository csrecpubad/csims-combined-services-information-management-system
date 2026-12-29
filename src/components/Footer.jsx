
import React from "react";

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div>
          <h3>Recruitment and Examination Division</h3>
          <p>
            Ministry of Public Administration, Provincial Councils
            and Local Government
          </p>
        </div>

        <div className="footer-right">
          <p>Combined Services Information Management System (CSIMS)</p>
          <p>© {new Date().getFullYear()} CSREC & sanjayakasun All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
