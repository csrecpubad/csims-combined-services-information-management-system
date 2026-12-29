
import { useState } from "react";
import { verifyOffice } from "../services/api";

export default function Login({ onContinue }) {
  const [officeCode, setOfficeCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^\d{7}$/.test(officeCode.trim())) {
      setError("Please enter a valid 7-digit office code.");
      return;
    }

    setIsLoading(true);

    try {
      const result = await verifyOffice(officeCode.trim());

      if (
        !result.sessionToken ||
        !result.expiresAt
      ) {
        throw new Error(
          "The server did not return valid session information."
        );
      }

      // Pass the complete verified session to App.jsx.
      onContinue({
        officeCode: result.officeCode,
        officeName: result.officeName,
        sessionToken: result.sessionToken,
        expiresAt: Number(result.expiresAt),
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="login-section">
      <div className="login-card">

        <div className="login-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            width="35"
            height="35"
          >
            <path d="M4 21h16M6 21V8l6-5 6 5v13" />
            <path d="M9 21v-6h6v6M9 10h.01M15 10h.01" />
          </svg>
        </div>

        <span className="login-subtitle">CSIMS</span>

        <h2>Institute Login</h2>

        <p className="login-description">
          Welcome to the Combined Services Information
          Management System (CSIMS).
          <br />
          Please enter your assigned institute code to continue.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="officeCode">Institute Code</label>

          <div className="input-wrapper">
            <span className="input-icon">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M7 9h.01M11 9h.01M15 9h.01M7 13h10" />
              </svg>
            </span>

            <input
              id="officeCode"
              type="text"
              inputMode="numeric"
              maxLength={7}
              placeholder="Enter your 7-digit institute code"
              value={officeCode}
              onChange={(e) => {
                setOfficeCode(
                  e.target.value.replace(/\D/g, "")
                );
                setError("");
              }}
              autoComplete="off"
              required
            />
          </div>

          {error && (
            <div className="form-message error-message">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? "Verifying..." : "Continue"}
            {!isLoading && <span>→</span>}
          </button>
        </form>

        <div className="login-help">
          <span className="help-icon">ⓘ</span>
          <p>
            Your institute code is provided by the Ministry.
            Please contact the relevant authority if you
            have not received your code.
          </p>
        </div>

        <div className="security-note">
          <span>🔒</span>
          Authorized office access only
        </div>

      </div>
    </main>
  );
}
