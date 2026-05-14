import React from "react";
const MinimalTemplate = ({ data }) => (
  <div style={{ fontFamily: "Helvetica", color: "#333" }}>
    <h2 style={{ borderBottom: "2px solid #000" }}>{data.name}</h2>
    <p>{data.email} | {data.phone}</p>
    <section><strong>Summary:</strong> {data.summary}</section>
    <section><strong>Education:</strong> {data.education}</section>
    <section><strong>Experience:</strong> {data.experience}</section>
    <section><strong>Skills:</strong> {data.skills}</section>
    <section><strong>Projects:</strong> {data.projects}</section>
  </div>
);
export default MinimalTemplate;
