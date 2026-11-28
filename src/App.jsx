import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    window.document.body.className = theme === "light" ? "light-theme" : "dark-theme";
  }, [theme]);

  return (
    <>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        {theme === "light" ? "Switch to Dark" : "Switch to Light"}
      </button>
    </>
  );
}

export default App;
