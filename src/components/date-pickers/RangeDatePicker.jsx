import DatePicker from "react-datepicker";
import { FaXmark } from "react-icons/fa6";
import { PiCalendarDots } from "react-icons/pi";

const RangeDatePicker = ({ parentClassName, label, dateClassName, startDate, endDate, setDateRange, setOpen, open, dateRange, datePickerRef }) => {
  return (
    <div className={`${parentClassName}`} ref={datePickerRef}>
      <label htmlFor={label} className='font-outfit font-normal text-nowrap text-[.75rem] text-light-text leading-4.5'>{label}</label>
      
        {/* DatePicker Wrapper */}
        <div className="relative w-full z-30" ref={datePickerRef}>
          <div
            className="w-full text-primary font-outfit text-[.875rem] focus:outline-none flex flex-row-reverse justify-start items-center gap-3 cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <PiCalendarDots
              size={26}
              className="absolute -left-4 text-primary text-xl px-1 cursor-pointer "
            />
            
            <DatePicker
              selected={startDate}  
              dateFormat="dd/MM/yyyy"
              placeholderText={new Date().toLocaleDateString("en-GB")}
              open={open}
              className="w-full focus:outline-none ml-3 bg-transparent"
              selectsRange={true}
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => {
                setDateRange(update);
                setOpen(false);
              }}
              isClearable={true}
            />
    
   
           {dateRange[0] && (
              <button
                className="absolute right-[2px] top-1/2 transform -translate-y-1/2 bg-red-bg-two w-5 h-5 rounded-3xl flex items-center justify-center hover:bg-red-bg-two text-red-text cursor-pointer font-bold"
                onClick={() => setDateRange([null, null])}
              >
                <FaXmark/>
              </button>
            )}
          </div>
        </div>
    </div>
  );
};

export default RangeDatePicker;
