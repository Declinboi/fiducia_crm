import React, { useState } from "react";
import banner from "../../assets/login/login-banner.webp";
import Button from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import arrowRight from "../../assets/icons/arrow-right-icon.webp";
import OtpInput from "../../components/input/otp";
import Navbar from "../../components/navbar/Navbar";
import { SuccessModal } from "../../components/modals/AuthModal";
import { AnimatePresence } from "motion/react";

const AppOtpVerify = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      setError("Please enter a 6-digit code.");
      return;
    }

    // Simulate success
    console.log("OTP Submitted:", otp);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/dashboard-options"); // Redirect to your dashboard route
  };

  return (
    <section className="w-full bg-white h-[90dvh] lg:h-auto">
      <Navbar />
      <div className="w-full mx-auto flex flex-col lg:flex-row gap-10 justify-center lg:justify-between pb-10 px-6 xl:px-14 h-full lg:h-auto">
        <img
          loading="lazy"
          src={banner}
          alt="Fiducia Dashboard"
          className="w-full lg:w-1/2 h-[886px] hidden lg:flex object-cover rounded-4xl"
        />

        <div className="flex flex-col justify-start mt-50 items-start gap-10 mx-auto w-fit">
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
          <p className="text-gray-thirteen font-medium text-sm">
            Enter one-time pass code sent to your authenticator app connected to
            your email address
          </p>

          <OtpInput
            name="otp"
            label="OTP"
            value={otp}
            onChange={setOtp}
            otpLength={6}
            required
            error={error}
            placeholder="-"
            className="w-full"
            inputClassName="size-18 rounded-2xl text-sm text-center border border-gray-five focus:outline-none focus:ring-2 focus:ring-primary"
            labelClassName="text-xs font-medium text-light-text-two"
          />

          <Button
            onClick={handleSubmit}
            disabled={otp.length < 6}
            className={`w-full rounded-3xl h-12 lg:h-14 text-white ${
              otp.length < 6 ? "bg-button-blur" : "bg-primary"
            }`}
          >
            Confirm Code
          </Button>
        </div>
      </div>
      <AnimatePresence>
      <SuccessModal
        isOpen={showModal}
        onClose={handleCloseModal}
        title="2FA Set Up Successfully"
        description="App Authentication has been set up on your account. This will be required for subsequent login."
        buttonText="Proceed to Dashboard"
      />
       </AnimatePresence>
    </section>
  );
};

export default AppOtpVerify;
