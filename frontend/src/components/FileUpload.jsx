import axios from "axios";

function FileUpload({ onResult, setLoading, setError }) {
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.name.endsWith(".txt")) {
      setError("Please upload a .txt WhatsApp chat file");
      return;
    }

    setError("");
    setLoading(true);
    onResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:5000/analyze",
        formData
      );
      onResult(response.data);
    } catch (err) {
      setError("Failed to analyze file. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-box">
      <label className="upload-label">
        Upload WhatsApp Chat (.txt)
        <input type="file" accept=".txt" onChange={handleFileUpload} hidden />
      </label>
    </div>
  );
}

export default FileUpload;
