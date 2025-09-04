import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import mountain from "./assets/mountain.jpg";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);
  const greeting = import.meta.env.VITE_GREETING;
  const [myIp, setMyIP] = useState("");

  useEffect(() => {
    const fetchIpAddress = async () => {
      const apiURL = import.meta.env.VITE_API_URL;
      try {
        const response = await fetch(`${apiURL}?format=json`);

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        setMyIP(data.ip);
      } catch (error) {
        setMyIP("NOT AVAILABLE");
        console.log(error.message);
      }
    };

    fetchIpAddress();
  }, []);

  return (
    <>
      <Header />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <a href="https://unsplash.com/" target="_blank">
          <img src={mountain} className="logo" alt="Mountain" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h2>{greeting}</h2>
      <h3>{myIp}</h3>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Footer />
    </>
  );
}

export default App;
