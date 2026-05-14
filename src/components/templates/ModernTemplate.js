import React from "react";
const ModernTemplate = ({ data }) => (
  <div style={{ fontFamily: "Arial" }}>
    <h2>{data.name}</h2>
    <h5 className="text-primary">{data.title}</h5>
    <p>{data.email} | {data.phone}</p>
    <hr />
    <h4>Summary</h4>
    <p>{data.summary}</p>
    <h4>Education</h4>
    <p>{data.education}</p>
    <h4>Experience</h4>
    <p>{data.experience}</p>
    <h4>Skills</h4>
    <p>{data.skills}</p>
    <h4>Projects</h4>
    <p>{data.projects}</p>
  </div>
);
export default ModernTemplate;
