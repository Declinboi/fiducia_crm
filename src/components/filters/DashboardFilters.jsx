import React, { useRef, useState, useEffect } from "react";
import pattern from "../../assets/dashboard/container-pattern.webp";
import filter from "../../assets/icons/filter-icon.webp";
import globe from "../../assets/icons/globe-icon.webp";
import DatePicker from "react-datepicker";
import { PiCalendarDots } from "react-icons/pi";
import "react-datepicker/dist/react-datepicker.css";
import { FaXmark } from "react-icons/fa6";

const DashboardFilters = () => {
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [open, setOpen] = useState(false);
  const datePickerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const formatDate = (date) => (date ? date.toLocaleDateString("en-GB") : "");

  return (
    <div className="w-full flex flex-col justify-end items-start gap-8 font-outfit">
      <h2 className="text-[1.5rem] leading-[30.24px] font-medium text-light-text">
        Filters
      </h2>
      <div className="w-full flex flex-col justify-center items-center gap-3">
        {/* Lead Type */}
        <div className="w-full border border-button-border-ash bg-gray-three flex justify-start items-center px-4 gap-2 h-[54px] rounded-2xl">
          <img width={22} height={22} src={filter} alt="Filter Icon" />
          <p className="text-light-text font-outfit font-normal leading-6 text-[.875rem]">
            Lead type
          </p>
        </div>

        {/* Region */}
        <div className="w-full border border-button-border-ash bg-gray-three flex justify-start items-center px-4 gap-2 h-[54px] rounded-2xl">
          <img width={22} height={22} src={globe} alt="Globe Icon" />
          <p className="text-light-text font-outfit font-normal leading-6 text-[.875rem]">
            Region/category
          </p>
        </div>

        {/* DatePicker Wrapper */}
        <div className="relative w-full z-30" ref={datePickerRef}>
          <div
            className="w-full border border-button-border-ash bg-gray-three px-4 py-3 h-[54px] rounded-2xl text-primary font-outfit text-[.875rem] focus:outline-none flex flex-row-reverse justify-start items-center gap-2 cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <PiCalendarDots className="absolute top-4 left-4 text-primary text-xl cursor-pointer" />

            <DatePicker
              selected={startDate}
              dateFormat="dd/MM/yyyy"
              placeholderText={new Date().toLocaleDateString("en-GB")}
              // open={open}
              className="w-full focus:outline-none pr-4 bg-transparent ml-4"
              selectsRange={true}
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => {
                setDateRange(update);
                setOpen(false);
              }}
              isClearable={true}
            />

            {/* Display Selected Range */}

            {/* Small Date Range Text */}

            {/* Clear Button */}

            {dateRange[0] && (
                <span className="text-[8px] text-primary ml-4">
                  {`${formatDate(startDate)} - ${formatDate(endDate)}`}
                </span>
              ) && (
                <button
                  className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-red-bg-two w-5 h-5 rounded-3xl flex items-center justify-center hover:bg-red-bg-two text-red-text cursor-pointer font-bold "
                  onClick={() => setDateRange([null, null])}
                >
                  <FaXmark className="text-red-500" />
                </button>
              )}
          </div>
        </div>
      </div>

      {/* User Insight Box */}
      <div className="relative w-full h-[248px] rounded-2xl border border-blue-border px-4 py-3 flex flex-col justify-end items-start overflow-hidden">
        <img
          className="absolute z-[5px] -top-2 right-0"
          width={739.83}
          height={175.71}
          src={pattern}
          alt="Container Pattern"
        />

        <div className="relative w-full z-10 flex flex-col justify-end items-start gap-1">
          <p className="text-[.75rem] text-light-text-two leading-[18px] font-normal">
            User insight
          </p>
          <h1 className="leading-[45px] text-[1.5rem] font-normal">
            Most Common
            <br />
            Lead Status <br />
            This Week:
            <br />
            <span className="font-bold text-primary">Completed Deals</span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default DashboardFilters;
