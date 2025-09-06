import { useState } from "react";
import { PiEyeSlashDuotone } from "react-icons/pi";
import { PiEye } from "react-icons/pi";


const PasswordField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error = "",
  className = "",
  passwordReveal,
  setPasswordReveal,
  labelClassName,
  requiredIcon = false
}) => {
  const [touched, setTouched] = useState(false);

  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full transition-all ${className}`}>
      {label && (
        <label htmlFor={name} className={`${labelClassName}`}>
          {label}{" "}{requiredIcon && <span className="text-red-text">*</span>}
        </label>
      )}
      <div className={`w-full flex justify-between items-center gap-4 rounded-2xl h-16 px-6 bg-input ${error ? 'border border-red-text' : 'border border-gray-five'}`}>
        <input
            type={type}
            name={name}
            id={name}
            value={value}
            onChange={(e) => {
              onChange(e);
              setTouched(true);
            }}
            placeholder={placeholder}
            onBlur={() => setTouched(true)}
            className="outline-none flex-grow placeholder:text-[.875rem]"
            required={required}
        />
        <div className="transition-all">
            {
                passwordReveal ? (
                    <PiEyeSlashDuotone onClick={() => setPasswordReveal(false)} className="text-label text-[1.5rem] cursor-pointer" />
                ) : (
                    <PiEye onClick={() => setPasswordReveal(true)} className="text-label text-[1.5rem] cursor-pointer" />
                )
            }
        </div>
      </div>
      {touched && error && <span className="text-red-500 text-[.7rem] font-jakarta">{error}</span>}
    </div>
  );
};

export default PasswordField;

