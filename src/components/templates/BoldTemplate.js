import React from "react";
const BoldTemplate = ({ data }) => (
  <div style={{ fontFamily: "Verdana", backgroundColor: "#f5f5f5", padding: "20px", borderRadius: "5px" }}>
    <h1 style={{ color: "#007bff" }}>{data.name}</h1>
    <h5>{data.title}</h5>
    <p>{data.email} | {data.phone}</p>
    <h4>PROFILE</h4>
    <p>{data.summary}</p>
    <h4>EDUCATION</h4>
    <p>{data.education}</p>
    <h4>EXPERIENCE</h4>
    <p>{data.experience}</p>
    <h4>SKILLS</h4>
    <p>{data.skills}</p>
    <h4>PROJECTS</h4>
    <p>{data.projects}</p>
  </div>
);
export default BoldTemplate;
