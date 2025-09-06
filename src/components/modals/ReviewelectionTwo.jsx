import React from "react";
import Button from "../button/Button";

const ReviewelectionTwo = ({ setIsBulkStatus }) => {
  return (
    <div className="w-full bg-blue-six rounded-2xl sm:h-[64px] border border-blue-border-two flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 px-3 md:px-6 gap-3">
      <p className="leading-6 font-outfit font-normal text-[1rem] text-light-text">
        20 leads selected
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-start sm:items-center gap-4 w-auto">
        <Button
          onClick={() => {
            setIsBulkStatus(true);
          }}
          className="bg-primary cursor-pointer text-white w-[183px] h-10 py-2.5 px-2 gap-2 rounded-[14px] flex justify-center items-center font-outfit font-medium leading-5 text-[.875rem]"
        >
          Review selection
        </Button>
        <Button
          onClick={() => {
            setIsBulkStatus(false);
          }}
          className="w-[123px] h-10 py-2.5 px-2 gap-2 flex justify-center items-center rounded-[14px] bg-gray-twenty-two border border-gray-twenty-three text-light-text font-medium text-[.875rem] font-outfit leading-5"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default ReviewelectionTwo;
