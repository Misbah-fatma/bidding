
const FormInput = ({ label, name, unit, value, onChange }) => (
  <div className="mb-3">
    <label className="form-label fw-semibold small">
      {label}
    </label>

    <div className="input-group input-group-sm">
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="form-control rounded-0"
      />
      {unit && (
        <span className="input-group-text rounded-0">
          {unit}
        </span>
      )}
    </div>
  </div>
);

export default FormInput