import React from "react";
const SimpleTemplate = ({ data }) => (
  <div style={{ fontFamily: "Georgia" }}>
    <h3>{data.name}</h3>
    <p>{data.title}</p>
    <small>{data.email} | {data.phone}</small>
    <hr />
    <b>Profile:</b> {data.summary}<br />
    <b>Education:</b> {data.education}<br />
    <b>Experience:</b> {data.experience}<br />
    <b>Skills:</b> {data.skills}<br />
    <b>Projects:</b> {data.projects}
  </div>
);
export default SimpleTemplate;
