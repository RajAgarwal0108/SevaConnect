import React, { useEffect } from "react";
import LoginPage from "./Components/LoginPage";
function App() {
  useEffect(() => {
    const fetchData = async () => {
      console.log("Entered fetchData");
      try {
        const res = await fetch("http://localhost:3000/api");
        const data = await res.json();
        console.log("Data:", data);
      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchData();
  }, []);

  return (
      <>
        <LoginPage/>
      </>

  );
}

export default App;
