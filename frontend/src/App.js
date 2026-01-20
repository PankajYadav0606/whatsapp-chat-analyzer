import { useState } from "react";
import Header from "./components/Header";
import FileUpload from "./components/FileUpload";
import ChatGraph from "./components/ChatGraph";
import ActiveUsers from "./components/ActiveUsers";
import "./styles/app.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <>
      <Header />

      <div className="app">
        <FileUpload
          onResult={setResult}
          setLoading={setLoading}
          setError={setError}
        />

        {loading && <div className="loader">Analyzing chat...</div>}
        {error && <div className="error">{error}</div>}

        {result && !loading && (
          <>
            <div className="card">
              <ChatGraph data={result} />
            </div>

            <div className="card">
              <ActiveUsers users={result.active4DaysUsers} />
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default App;
