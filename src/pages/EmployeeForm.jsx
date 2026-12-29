
import { useEffect, useRef, useState } from "react";
import { getFormOptions, submitRecords } from "../services/api";

const createEmptyEmployee = () => ({
  service: "",
  grade: "",
  employeeName: "",
  employeeNumber: "",
  firstAppointmentDate: "",
  nic: "",
  workplace: "",
  issue: "",
  issueExplanation: "",
  latestSubmissionToDGCS: "",
});

export default function EmployeeForm({ office, onSessionExpired }) {
  const [employee, setEmployee] = useState(createEmptyEmployee());

  const [services, setServices] = useState([]);
  const [issues, setIssues] = useState([]);

  const [loadingOptions, setLoadingOptions] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [remainingSeconds, setRemainingSeconds] = useState(
    Math.max(0, Math.ceil((office.expiresAt - Date.now()) / 1000))
  );

  const expiryHandled = useRef(false);

  // Load dropdown options.
  useEffect(() => {
    let isMounted = true;

    const loadOptions = async () => {
      try {
        setLoadingOptions(true);

        const result = await getFormOptions();

        if (isMounted) {
          setServices(result.services || []);
          setIssues(result.issues || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoadingOptions(false);
        }
      }
    };

    loadOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fixed 10-minute session countdown.
  useEffect(() => {
    const updateCountdown = () => {
      const seconds = Math.max(
        0,
        Math.ceil((office.expiresAt - Date.now()) / 1000)
      );

      setRemainingSeconds(seconds);

      if (seconds <= 0 && !expiryHandled.current) {
        expiryHandled.current = true;
        onSessionExpired();
      }
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [office.expiresAt, onSessionExpired]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remaining
    ).padStart(2, "0")}`;
  };

  const handleChange = (field, value) => {
    setEmployee((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (Date.now() >= office.expiresAt) {
      onSessionExpired();
      return;
    }

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const result = await submitRecords(
        office.officeCode,
        office.sessionToken,
        employee
      );

      // Do not accept a response as a successful submission
      // if the local session has already expired.
      if (Date.now() >= office.expiresAt) {
        onSessionExpired();
        return;
      }

      setSuccess(
        result.message ||
        "Employee information submitted successfully."
      );

      // Clear the form for the next employee.
      setEmployee(createEmptyEmployee());

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } catch (err) {
      if (
        err.message.toLowerCase().includes("session") &&
        err.message.toLowerCase().includes("expired")
      ) {
        onSessionExpired();
        return;
      }

      setError(err.message || "Unable to submit employee information.");

    } finally {
      setIsSubmitting(false);
    }
  };

  const isExpired = remainingSeconds <= 0;

  const progressPercentage = Math.max(
    0,
    Math.min(100, (remainingSeconds / 600) * 100)
  );

  return (
    <div className="form-page">
      <div className="form-container">

        {/* Page Heading */}
        <div className="form-heading">
          <span className="form-label">
            EMPLOYEE INFORMATION MANAGEMENT
          </span>

          <h1>Employee Information Form</h1>

          <p>
            Enter and submit employee information individually.
            You can continue adding employee records until your
            working session expires.
          </p>
        </div>

        {/* Office Information */}
        <div className="form-section">
          <h2>Office Information</h2>

          <div className="form-grid">
            <div className="form-group">
              <label>Office Code</label>
              <input
                type="text"
                value={office.officeCode}
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Office Name</label>
              <input
                type="text"
                value={office.officeName}
                readOnly
              />
            </div>
          </div>
        </div>

        {/* Session Countdown */}
        <div className={`session-card ${
          remainingSeconds <= 60 ? "session-warning" : ""
        }`}>
          <div className="session-top">
            <div>
              <span className="session-label">
                OFFICE WORKING SESSION
              </span>

              <p>
                Your session will expire automatically.
              </p>
            </div>

            <div className="session-timer">
              {formatTime(remainingSeconds)}
            </div>
          </div>

          <div className="session-progress">
            <div
              className="session-progress-bar"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <small>
            {remainingSeconds <= 60
              ? "Your session is about to expire. Please submit your current record."
              : "You can submit more employee records while this session is active."}
          </small>
        </div>

        {/* Messages */}
        {error && (
          <div className="form-message error-message">
            {error}
          </div>
        )}

        {success && (
          <div className="form-message success-message">
            {success}
            <p className="next-record-message">
              You can now enter the next employee's information.
            </p>
          </div>
        )}

        {loadingOptions && (
          <div className="form-message">
            Loading services and issue categories...
          </div>
        )}

        {/* Employee Form */}
        <form onSubmit={handleSubmit}>

          {/* Employee Details */}
          <div className="form-section">
            <h2>Employee Details</h2>

            <p className="section-description">
              Enter the employee's personal and service information.
            </p>

            <div className="form-grid">

              <div className="form-group">
                <label>
                  Service <span>*</span>
                </label>

                <select
                  value={employee.service}
                  onChange={(e) =>
                    handleChange("service", e.target.value)
                  }
                  required
                  disabled={loadingOptions || isExpired}
                >
                  <option value="" disabled>
                    Select Service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  Grade of Service <span>*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter grade of service"
                  value={employee.grade}
                  onChange={(e) =>
                    handleChange("grade", e.target.value)
                  }
                  required
                  disabled={isExpired}
                />
              </div>

              <div className="form-group">
                <label>
                  Employee Name <span>*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter full name"
                  value={employee.employeeName}
                  onChange={(e) =>
                    handleChange("employeeName", e.target.value)
                  }
                  required
                  disabled={isExpired}
                />
              </div>

              <div className="form-group">
                <label>
                  Employee Number <span>*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter employee number"
                  value={employee.employeeNumber}
                  onChange={(e) =>
                    handleChange("employeeNumber", e.target.value)
                  }
                  required
                  disabled={isExpired}
                />
              </div>

              <div className="form-group">
                <label>
                  First Appointment Date <span>*</span>
                </label>

                <input
                  type="date"
                  value={employee.firstAppointmentDate}
                  onChange={(e) =>
                    handleChange("firstAppointmentDate", e.target.value)
                  }
                  required
                  disabled={isExpired}
                />
              </div>

              <div className="form-group">
                <label>
                  National Identity Card Number <span>*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter NIC number"
                  value={employee.nic}
                  onChange={(e) =>
                    handleChange("nic", e.target.value.toUpperCase())
                  }
                  maxLength={12}
                  required
                  disabled={isExpired}
                />
              </div>

              <div className="form-group full-width">
                <label>
                  Workplace <span>*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter current workplace"
                  value={employee.workplace}
                  onChange={(e) =>
                    handleChange("workplace", e.target.value)
                  }
                  required
                  disabled={isExpired}
                />
              </div>

            </div>
          </div>

          {/* Service-Related Issues */}
          <div className="form-section">
            <h2>Service-Related Issue Details</h2>

            <p className="section-description">
              Provide information about the employee's issue.
            </p>

            <div className="form-grid">

              <div className="form-group full-width">
                <label>
                  Type of Issue <span>*</span>
                </label>

                <select
                  value={employee.issue}
                  onChange={(e) =>
                    handleChange("issue", e.target.value)
                  }
                  required
                  disabled={loadingOptions || isExpired}
                >
                  <option value="" disabled>
                    Select Issue Type
                  </option>

                  {issues.map((issue) => (
                    <option key={issue} value={issue}>
                      {issue}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group full-width">
                <label>
                  Explain the Issue <span>*</span>
                </label>

                <textarea
                  rows="5"
                  placeholder="Please explain the issue in detail..."
                  value={employee.issueExplanation}
                  onChange={(e) =>
                    handleChange("issueExplanation", e.target.value)
                  }
                  maxLength={1500}
                  required
                  disabled={isExpired}
                />

                <small>
                  {employee.issueExplanation.length}/1500 characters
                </small>
              </div>

              <div className="form-group">
                <label>
                  Latest Submission Date to DGCS <span>*</span>
                </label>

                <input
                  type="date"
                  value={employee.latestSubmissionToDGCS}
                  onChange={(e) =>
                    handleChange(
                      "latestSubmissionToDGCS",
                      e.target.value
                    )
                  }
                  required
                  disabled={isExpired}
                />
              </div>

            </div>
          </div>

          {/* Submit */}
          <div className="form-actions">
            <button
              type="submit"
              className="primary-button"
              disabled={
                isSubmitting ||
                loadingOptions ||
                isExpired ||
                services.length === 0 ||
                issues.length === 0
              }
            >
              {isSubmitting
                ? "Submitting Employee Information..."
                : "Submit Employee Details"}
            </button>
          </div>

          <p className="section-description submission-note">
            After successful submission, the form will clear
            automatically so you can enter another employee.
          </p>

        </form>
      </div>
    </div>
  );
}
