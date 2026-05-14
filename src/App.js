import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import "./App.css";

function App() {
  const [resumeData, setResumeData] = useState({});
  const [template, setTemplate] = useState("modern");

  return (
    <div className="container-fluid">
      <h1 className="text-center my-3">Resume Builder</h1>
      <div className="row">
        <div className="col-md-4">
          <ResumeForm setResumeData={setResumeData} />
          <div className="mt-3">
            <h5>Select Template</h5>
            <select className="form-select" onChange={(e) => setTemplate(e.target.value)}>
              <option value="modern">Modern</option>
              <option value="simple">Simple</option>
              <option value="classic">Classic</option>
              <option value="minimal">Minimal</option>
              <option value="bold">Bold</option>
            </select>
          </div>
        </div>
        <div className="col-md-8">
          <ResumePreview resumeData={resumeData} template={template} />
        </div>
      </div>
    </div>
  );
}

export default App;
