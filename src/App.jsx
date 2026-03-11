import { useEffect, useState } from "react";

function App() {
  const [Button, setButton] = useState(null);

  useEffect(() => {
    const script = document.createElement("script");

    script.src =
      "https://cdn.jsdelivr.net/gh/nagarro-ankit/react-button-lib@master/dist/react-button-util.umd.js";

    script.onload = () => {
      console.log("CDN Button Loaded");
      setButton(() => window.ReactButton);
    };

    document.body.appendChild(script);
  }, []);

  return (
    <div>
      <h2>Host App</h2>

      {Button ? (
        <Button label="Click Me" />
      ) : (
        "Loading button..."
      )}
    </div>
  );
}

export default App;