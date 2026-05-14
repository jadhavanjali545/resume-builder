import React from "react";
import Modern from "./templates/ModernTemplate";
import Simple from "./templates/SimpleTemplate";
import Classic from "./templates/ClassicTemplate";
import Minimal from "./templates/MinimalTemplate";
import Bold from "./templates/BoldTemplate";

const ResumePreview = ({ resumeData, template }) => {
  const TemplateComponent = {
    modern: Modern,
    simple: Simple,
    classic: Classic,
    minimal: Minimal,
    bold: Bold,
  }[template];

  return (
    <div className="border p-3 rounded bg-light">
      <TemplateComponent data={resumeData} />
      <div className="text-center mt-3">
        <button className="btn btn-primary" onClick={() => window.print()}>
          Download / Print PDF
        </button>
      </div>
    </div>
  );
};

export default ResumePreview;
