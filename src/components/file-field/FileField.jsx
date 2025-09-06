import { useState } from "react";
import fileUpload from '../../assets/icons/file-upload-icon.webp';
import React from "react";
import { RiDeleteBin7Line } from "react-icons/ri";

const FileField = ({
  label,
  name,
  onChange,
  required = false,
  error = "",
  className = "",
  inputClassName = "",
  labelClassName = "",
  fileName,
}) => {
  const [touched, setTouched] = useState(false);
  

  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full ${className}`}>
      {label && (
        <label htmlFor={name} className={`${labelClassName}`}>
          {label}
        </label>
      )}
      <input
        type="file"
        name={name}
        id={name}
        onChange={onChange}
        onBlur={() => setTouched(true)}
        className="hidden"
        required={required}
      />
      <label
        htmlFor={name}
        className={`cursor-pointer border border-gray-300 px-4 py-2 ${inputClassName}`}
      >
        {fileName}
        {fileName === "No file selected" ? (
          <img width={20} height={20} src={fileUpload} alt="File Upload" />
        ) : (
          <RiDeleteBin7Line className='text-red-text' size={20}/>
        )}
      </label>
      {touched && error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
};

export default FileField;
