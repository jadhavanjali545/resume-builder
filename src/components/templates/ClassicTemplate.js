import React from "react";
const ClassicTemplate = ({ data }) => (
  <div style={{ fontFamily: "Times New Roman" }}>
    <h2>{data.name}</h2>
    <p>{data.title} | {data.phone} | {data.email}</p>
    <h4>Objective</h4>
    <p>{data.summary}</p>
    <h4>Education</h4>
    <p>{data.education}</p>
    <h4>Work Experience</h4>
    <p>{data.experience}</p>
    <h4>Skills</h4>
    <p>{data.skills}</p>
    <h4>Projects</h4>
    <p>{data.projects}</p>
  </div>
);
export default ClassicTemplate;
