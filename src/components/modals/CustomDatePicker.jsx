"use client";

import { useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function CustomDatePicker({setIsChangeDate, isChangeDate}) {
  // const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <div className="flex flex-col items-center space-y-4 absolute right-[120%]">

      <Transition show={isChangeDate} as="div">
        <Dialog
          open={isChangeDate}
          onClose={() => setIsChangeDate(false)}
          className="fixed inset-0 flex items-center justify-center z-50"
        >
          <div className="absolute inset-0 bg-black opacity-40" />
          <div className="relative bg-white rounded-xl shadow-xl p-6 w-96">
            <div className="flex justify-between items-center border-b pb-2">
              <h2 className="text-lg font-semibold">Select Date</h2>
              <button onClick={() => setIsChangeDate(false)}>✖</button>
            </div>

            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="mt-4"
              modifiersClassNames={{
                selected: "bg-blue-600 text-white rounded-3xl",
                today: "font-bold",
              }}
            />

            {/* Footer Actions */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setIsChangeDate(false)}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsChangeDate(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Apply
              </button>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* Display Selected Date */}
      {selectedDate && (
        <p className="text-lg text-gray-700">
          Selected Date: {format(selectedDate, "PPP")}
        </p>
      )}
    </div>
  );
}
