import { useState } from "react";

const TextArea = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error = "",
  className = "",
  textareaClassName = "",
  labelClassName = "",
  rows = 4,
}) => {
  const [touched, setTouched] = useState(false);

  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full ${className}`}>
      {label && (
        <label htmlFor={name} className={`${labelClassName}`}>
          {label}<span className="text-red-text">*</span>
        </label>
      )}
      <textarea
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onBlur={() => setTouched(true)}
        rows={rows}
        className={`resize-none ${textareaClassName}`}
        required={required}
      />
      {touched && error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
};

export default TextArea;
