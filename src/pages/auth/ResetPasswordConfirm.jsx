import React from "react";
import Navbar from "../../components/navbar/Navbar";
import banner from "../../assets/login/login-banner.webp";
import { Link } from "react-router-dom";
import lock from "../../assets/icons/lock-icon.webp";
import arrowRight from "../../assets/icons/arrow-right-icon.webp";

const ResetPasswordConfirm = () => {
  return (
    <section className="w-full bg-white">
      <Navbar />
      <div className="w-full mx-auto flex flex-col lg:flex-row gap-10 justify-center lg:justify-between items-center pb-10 px-6 xl:px-14 h-full lg:h-auto">
        <img
          loading="lazy"
          src={banner}
          alt={`Fiducia Dashboard`}
          className="w-full lg:w-1/2 h-[886px] hidden lg:flex object-cover rounded-4xl"
        />

        <div className="flex flex-col justify-center items-center gap-10 w-full lg:w-1/2">
          <div className="flex flex-col gap-10 items-center">
            <div className="flex self-stretch justify-between items-center">
              <h1 className="text-title font-semibold leading-[40.32px] text-[2rem] space-x-[-1.5%]">
                Reset Password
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
                Back to Login
              </Link>
            </div>

            <div className="lg:w-[470px] h-[308px] bg-input border border-gray-five rounded-2xl p-8 flex flex-col justify-center gap-6 items-center">
              <div className="flex flex-col justify-center items-center gap-4">
                <img width={24} height={24} src={lock} alt="Lock Icon" />
                <h1 className="text-[#11233D] leading-[30.24px] font-medium text-[1.25rem]">
                  Reset Password Link Sent
                </h1>
              </div>
              <p className="text-[#777B82] leading-[33px] font-normal text-sm text-center w-full lg:w-[400px] lg:h-[85px]">
                Kindly check your email inbox or spam for password reset link
              </p>
            </div>
          </div>

          <Link
            href={`/`}
            className="text-primary font-semibold leading-[20.16px] text-[1rem] underline"
          >
            Contact support
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ResetPasswordConfirm;
