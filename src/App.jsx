
import { useCallback, useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import EmployeeForm from "./pages/EmployeeForm";

import "./App.css";

export default function App() {
  const [office, setOffice] = useState(null);

  const handleContinue = (verifiedSession) => {
    setOffice(verifiedSession);
  };

  const handleSessionExpired = useCallback(() => {
    setOffice(null);
  }, []);

  return (
    <>
      <Header />

      {!office ? (
        <Login onContinue={handleContinue} />
      ) : (
        <EmployeeForm
          office={office}
          onSessionExpired={handleSessionExpired}
        />
      )}

      <Footer />
    </>
  );
}
