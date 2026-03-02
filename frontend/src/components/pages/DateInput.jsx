import React from 'react'

const DateInput = ({ label, name, value, onChange }) => (
  <div className="mb-3">
    <label className="form-label fw-semibold small">
      {label}
    </label>
    <input
      type="date"
      name={name}
      value={value}
      onChange={onChange}
      className="form-control form-control-sm rounded-0"
    />
  </div>
);



export default DateInput