import React, { useState } from "react";
import Login from "./pages/Login";  
import Home from "./pages/Home";    

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn ? (
        <Home onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />   
      )}
    </>
  );
};

export default App;
