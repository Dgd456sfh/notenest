import { useRef, useState } from "react";
import { FaFilePdf } from "react-icons/fa";

function UploadCard() {
  const fileInput = useRef(null);

  const [fileName, setFileName] = useState("");
  const [summary, setSummary] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files[0];

    if (file && file.type === "application/pdf") {
      setFileName(file.name);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log(data);
setSummary(data.summary);

    } else {
      alert("Please upload a PDF");
    }
  };

  return (
    <div className="upload-card">

      <FaFilePdf className="pdf-icon" />

      <h2>
        Upload Your Notes
      </h2>

      <p>
        Drag your PDF here or browse files
      </p>

      <input
        type="file"
        accept="application/pdf"
        ref={fileInput}
        onChange={handleFile}
        hidden
      />

      <button onClick={() => fileInput.current.click()}>
        Upload PDF 📄
      </button>

      {fileName && (
        <div className="filename">
          📄 {fileName}
        </div>
      )}

      {summary && (
        <div className="summary">
          <h3>AI Summary</h3>
          <p>{summary}</p>
        </div>
      )}

    </div>
  );
}

export default UploadCard;