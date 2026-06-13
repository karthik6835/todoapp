import React from 'react';

const FormField = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  required = false,
  hint,
  options = [],
  textarea = false,
  rows = 4
}) => {
  const sharedProps = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    required
  };

  return (
    <label className="field">
      <span>{label}</span>
      {textarea ? (
        <textarea {...sharedProps} rows={rows} />
      ) : type === 'select' ? (
        <select {...sharedProps}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
};

export default FormField;
