export default function EmployeeForm() {
  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-heading">
          <span className="form-label">EMPLOYEE INFORMATION MANAGEMENT</span>

          <h1>Employee Information Form</h1>

          <p>
            Please enter the employee information and relevant service related
            issue details below.
          </p>
        </div>

        <div className="form-section">
          <h2>Employee Details</h2>
          <p className="section-description">
            Enter the employee's personal and service information.
          </p>

          <div className="form-grid">
            <div className="form-group">
              <label>Service <span>*</span></label>
              <select defaultValue="">
                <option value="" disabled>Select Service</option>
                <option>Sri Lanka Administrative Service</option>
                <option>Sri Lanka Engineering Service</option>
                <option>Sri Lanka Accountants' Service</option>
                <option>Sri Lanka Planning Service</option>
                <option>Sri Lanka Scientific Service</option>
                <option>Sri Lanka Architectural Service</option>
                <option>Sri Lanka Information & Communication Technology Service</option>
                <option>Management Service Officers' Service</option>
                <option>Development Officers' Service</option>
                <option>Government Translators' Service</option>
                <option>Sri Lanka Librarians' Service</option>
                <option>Combined Drivers' Service</option>
                <option>Office Employees' Service</option>
              </select>
            </div>

            <div className="form-group">
              <label>Grade of Service <span>*</span></label>
              <input type="text" placeholder="Enter grade of service" />
            </div>

            <div className="form-group">
              <label>Employee Name <span>*</span></label>
              <input type="text" placeholder="Enter full name" />
            </div>

            <div className="form-group">
              <label>Employee Number <span>*</span></label>
              <input type="text" placeholder="Enter employee number" />
            </div>

            <div className="form-group">
              <label>First Appointment Date <span>*</span></label>
              <input type="date" />
            </div>

            <div className="form-group">
              <label>National Identity Card Number <span>*</span></label>
              <input type="text" placeholder="Enter NIC number" />
            </div>

            <div className="form-group full-width">
              <label>Workplace <span>*</span></label>
              <input type="text" placeholder="Enter current workplace" />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Service-Related Issue Details</h2>
          <p className="section-description">
            Provide information about the employee's issue.
          </p>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Type of Issue <span>*</span></label>
              <select defaultValue="">
                <option value="" disabled>Select Issue Type</option>
                <option>Delay of Appointment Issues</option>
                <option>Confirmation Issues</option>
                <option>EB Release Issues</option>
                <option>Releasement Issues</option>
                <option>Foreign Leaves Issues</option>
                <option>Promotions Issues</option>
                <option>Retirement Issues</option>
                <option>Name Change Issues</option>
                <option>Link Language Releasement Issues</option>
                <option>Other Issues</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>Explain the Issue <span>*</span></label>
              <textarea
                rows="5"
                placeholder="Please explain the issue in detail..."
              />
            </div>

            <div className="form-group">
              <label>
                Latest Submission Date to DGCS <span>*</span>
              </label>
              <input type="date" />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="primary-button">
            Submit Employee Details
          </button>
        </div>
      </div>
    </div>
  );
}