import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {

  const navigate = useNavigate();

  useEffect(() => {

    // REMOVE TOKEN
    localStorage.removeItem("token");

    // REDIRECT TO LOGIN
    navigate("/login");

  }, [navigate]);

  return (

    <div className="flex items-center justify-center min-h-screen">

      <h1 className="text-2xl font-bold">
        Logging out...
      </h1>

    </div>
  );
}

export default Logout;