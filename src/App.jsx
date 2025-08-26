import React, { useState } from "react";
import Dashboard from "./Components/Dashboard"; 
import LoginRegister from "./Components/Loginregister"; 


const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? (

        <Dashboard onLogout={() => setIsLoggedIn(false)} />
      ) : (
        
        <LoginRegister onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
};

export default App;



