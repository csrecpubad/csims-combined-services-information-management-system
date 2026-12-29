
const API_URL =
  "https://script.google.com/macros/s/AKfycbxEl-eNzdzNfTLLrA7L0o-XYFW6IMibtUpnuRuXhv9LXwtY9omv_qEJIQjcuR10ABiI/exec";

async function sendRequest(action, data = {}) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        action,
        ...data,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Request failed.");
    }

    return result;

  } catch (error) {
    console.error("CSIMS API Error:", error);

    throw new Error(
      error.message || "Unable to connect to the CSIMS backend."
    );
  }
}

// Verify office and start a 10-minute session.
export function verifyOffice(officeCode) {
  return sendRequest("verifyOffice", {
    officeCode,
  });
}

// Load services and issue categories.
export function getFormOptions() {
  return sendRequest("getFormOptions");
}

// Submit ONE employee using the active session.
export function submitRecords(officeCode, sessionToken, employee) {
  return sendRequest("submitRecords", {
    officeCode,
    sessionToken,
    employees: [employee],
  });
}
