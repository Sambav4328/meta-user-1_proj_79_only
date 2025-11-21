import { useEffect, useState } from "react";
import "@/App.css";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const ping = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/ping`);
        setMessage(response.data.message);
      } catch (e) {
        setMessage("Error: " + e.message);
      }
    };
    ping();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Ping Test</h1>
        <p className="text-2xl">{message}</p>
      </div>
    </div>
  );
}

export default App;
