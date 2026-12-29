import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import EmployeeForm from "./pages/EmployeeForm";

import "./App.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login");

  const handleContinue = () => {
    setCurrentPage("form");
  };

  return (
    <>
      <Header />

      {currentPage === "login" && (
        <Login onContinue={handleContinue} />
      )}

      {currentPage === "form" && (
        <EmployeeForm />
      )}

      <Footer />
    </>
  );
}