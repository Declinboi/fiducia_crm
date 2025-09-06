import React, { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import banner from "../../assets/login/login-banner.webp";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import arrowRight from "../../assets/icons/arrow-right-icon.webp";
import SelectField from "../../components/select-field/SelectField";
import { SuccessModal } from "../../components/modals/AuthModal";
import { AnimatePresence } from "motion/react";

const SecurityQuestionStep = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add form validation here if needed
    console.log("Security questions submitted.");
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/dashboard-options");
  };

  return (
    <section className="w-full bg-white h-[90dvh] lg:h-auto">
      <Navbar />
      <div className="w-full mx-auto flex flex-col lg:flex-row gap-10 justify-center lg:justify-between items-center pb-10 px-6 xl:px-14 h-full lg:h-auto">
        <img
          loading="lazy"
          src={banner}
          alt="Fiducia Dashboard"
          className="w-full lg:w-1/2 h-[886px] hidden lg:flex object-cover rounded-4xl"
        />

        <div className="flex flex-col justify-center items-start gap-10 w-full lg:w-1/2">
          <div className="w-full sm:w-[473px] lg:w-full xl:w-[473px] 2xl:w-[573px] mx-auto flex flex-col justify-center items-start gap-6">
            <div className="flex w-full flex-col gap-3 items-start">
              <div className="flex self-stretch justify-between items-center">
                <h1 className="text-title font-semibold leading-[40.32px] text-[2rem] space-x-[-1.5%]">
                  2FA Set up
                </h1>
                <Link
                  to="/"
                  className="text-primary text-[1rem] flex gap-2 items-center leading-[20.16px] font-normal"
                >
                  <div className="size-6 items-center justify-center flex">
                    <img
                      width={4}
                      height={11}
                      src={arrowRight}
                      alt={"Arrow Icon"}
                      className="rotate-180 scale-150"
                    />
                  </div>
                  Go to Login
                </Link>
              </div>
              <p className="text-gray-thirteen font-medium text-base">
                Pick a few questions only you know the answers to—just in case.
              </p>
            </div>

            <div className="w-full flex flex-col justify-center items-start gap-8">
              {/* Question 1 */}

              <SelectField
                label="Security Question 1"
                name="question-1"
                text="Select Question"
                required
                labelClassName="text-light-text-two font-normal text-xs font-outfit flex justify-center items-center gap-2"
                inputClassName="border border-gray-border-two text-xs text-general-text font-normal rounded-2xl h-14 py-5 px-6 w-full flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none"
              />
              <Input
                label="Answer 1 "
                type="text"
                name="answer-1"
                placeholder="Enter answer here"
                required
                requiredIcon
                labelClassName="text-light-text-two font-normal text-xs font-outfit flex justify-center items-center gap-2"
                inputClassName="border border-gray-border-two text-xs text-general-text font-normal rounded-2xl h-14 py-5 px-6 w-full flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none"
              />

              {/* Question 2 */}
              <SelectField
                label="Security Question 2 (Optional)"
                name="question-2"
                text="Select Question"
                labelClassName="text-light-text-two font-normal text-xs font-outfit flex justify-center items-center gap-2"
                inputClassName="border border-gray-border-two text-xs text-general-text font-normal rounded-2xl h-14 py-5 px-6 w-full flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none"
              />
              <Input
                label="Answer 2"
                type="text"
                name="answer-2"
                placeholder="Enter answer here"
                labelClassName="text-light-text-two font-normal text-xs font-outfit flex justify-center items-center gap-2"
                inputClassName="border border-gray-border-two text-xs text-general-text font-normal rounded-2xl h-14 py-5 px-6 w-full flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none"
              />
            </div>
          <Button
            type="submit"
            onClick={handleSubmit}
            className="w-full rounded-3xl h-12 lg:h-16 bg-primary text-button-text flex justify-center items-center cursor-pointer"
          >
            Confirm Security Question
          </Button>
          </div>

        </div>
      </div>
      <AnimatePresence>
      <SuccessModal
        isOpen={showModal}
        onClose={handleCloseModal}
        title="2FA Set Up Successfully"
        description="Security Question Authentication has been set up on your account. This will be required for subsequent Login."
        buttonText="Proceed to Dashboard"
      />
       </AnimatePresence>
    </section>
  );
};

export default SecurityQuestionStep;
