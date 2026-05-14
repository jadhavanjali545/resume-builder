import React, { useState } from "react";

const ResumeForm = ({ setResumeData }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    title: "",
    summary: "",
    education: "",
    experience: "",
    skills: "",
    projects: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setResumeData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <form>
      {Object.keys(data).map((key) => (
        <div className="mb-2" key={key}>
          <label className="form-label">{key.charAt(0).toUpperCase() + key.slice(1)}</label>
          <textarea
            name={key}
            className="form-control"
            value={data[key]}
            onChange={handleChange}
            rows={key === "summary" ? 3 : 1}
          />
        </div>
      ))}
    </form>
  );
};

export default ResumeForm;
