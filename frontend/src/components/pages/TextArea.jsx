import React from 'react'

const TextArea = ({ label, name, value, onChange }) => (
  <div className="mb-3">
    <label className="form-label small fw-semibold">{label}</label>
    <textarea
      rows="2"
      name={name}
      value={value}
      onChange={onChange}
      className="form-control form-control-sm rounded-0"
    />
  </div>
);


export default TextArea