// import { useState } from "react";
import search from '../../assets/icons/search-icon.webp';

const SearchField = ({
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
//   error = "",
  className = "",
}) => {
//   const [touched, setTouched] = useState(false);

  return (
    <div className={`flex border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-12 px-6 w-full justify-start items-center gap-2.5 pl-2 py-2 pr-16 ${className}`}>
      <div className="px-2 py-[7px] gap-1 flex justify-center items-center w-[34px] h-8 rounded-xl border border-background bg-blue-bg">
        <img width={16} height={16} src={search} alt="Search Icon" />
      </div>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        // onBlur={() => setTouched(true)}
        className={`outline-none text-[.875rem] placeholder:text-[.75rem] w-full ${className}`}
        required={required}
      />
      {/* {touched && error && <span className="text-red-500 text-xs">{error}</span>} */}
    </div>
  );
};

export default SearchField;
