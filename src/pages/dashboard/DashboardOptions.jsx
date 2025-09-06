import React from "react";
import Navbar from "../../components/navbar/Navbar";
import banner from "../../assets/login/login-banner.webp";
import Button from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import arrowLeft from "../../assets/icons/arrow-right-icon.webp";
import frame from "../../assets/icons/Frame2.webp";
import frame3 from "../../assets/icons/Frame3.webp";

const DashBoardOptions = () => {
  const navigate = useNavigate();

  const OptionItem = ({ title, path }) => (
    <button
      onClick={() => navigate(path)}
      className="flex flex-col w-full h-[76px] top-[88px] mb-[8px] border-gray-200 rounded-[16px] border-[1px] px-4 py-5 hover:shadow-md transition-all"
    >
      <div className="flex justify-between items-center w-[271px] h-[48px] top-[104px]  left-[15px] gap-[16px] ">
        <div className="w-[32px] h-[32px] ">
          <img
            width={30}
            height={30}
            top={5}
            left={4}
            src={frame3}
            alt=" Icon"
          />
        </div>
        <div className="w-[223px] h-[48px] gap-[8px]">
          <div className="flex items-center gap-2 text-base font-semibold text-gray-900 ">
            {title}
          </div>
          <span className="flex text-[12px] text-left text-gray-400 w-[119px] h-[16px] font-normal">
            Proceed to dashboard
          </span>
        </div>
      </div>
    </button>
  );
  return (
    <section className="w-full bg-white h-[90dvh] lg:h-auto">
      <Navbar />
      <div className="w-full mx-auto flex flex-col lg:flex-row gap-10 justify-center lg:justify-between  items-center pb-10 px-6 xl:px-14 h-full lg:h-auto">
        <img
          loading="lazy"
          src={banner}
          alt="Fiducia Dashboard"
          className="w-full lg:w-1/2 h-[886px] hidden lg:flex object-cover rounded-4xl"
        />

        {/* Right Content Panel */}
        <div className="w-full lg:w-1/2 bg-white gap-[40px] ">
          {/* Header */}
          <div className="w-full sm:w-[473px] lg:w-full xl:w-[473px] 2xl:w-[573px] mx-auto gap-[12px]  ">
            <div className="justify-between w-full h-[48px] flex ">
              <h2 className="w-full  h-[48px] text-[32px] font-medium text-gray-900">
                Dashboard Options
              </h2>
              <Link
                to="/"
                className="text-primary text-[1rem] flex gap-2 items-center leading-[20.16px] font-normal"
              >
                <div className="size-6 items-center justify-center flex">
                  <img
                    width={4}
                    height={11}
                    src={arrowLeft}
                    alt={"Arrow Icon"}
                     className="rotate-180 scale-150"
                  />
                </div>
                LogOut
              </Link>
            </div>

            {/* Subtext */}
            <div className="text-[1rem]  w-full h-[24px] mt-[24px]">
              <p className="font-medium text-[1rem]  w-[331px] h-[24px] gap-[4px] text-gray-500">
                Select portal linked to your account to continue
              </p>
            </div>
          {/* Signed in info */}
          <div className="w-full h-[380px] mt-[32px] ">
            <div className="bg-blue-50 mb-[32px] border-blue-200 text-sm rounded-[16px] p-[12px] w-full h-[56px] ">
              <p className="text-blue-700 flex w-[449px] h-[32px] gap-[8px]   ">
                <div className="w-[32px] h-[32px] ">
                  <img
                    width={30}
                    height={30}
                    top={5}
                    left={4}
                    src={frame}
                    alt=" Icon"
                  />
                </div>
                <p className=" text-gray-800 w-[351px] h-[24px] ml-[4px]  ">
                  <span className="w-[231px] h-[24px] mr-[4px] font-normal text-[16px] ">
                    Signed in as johndoe@gmail.com
                  </span>
                  <span className="text-xs text-gray-400 w-[112px] h-[18px] ml-[4px]   ">
                    (Operations Inputter)
                  </span>
                </p>
              </p>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-4">
              <OptionItem title="CRM Platform" path="/dashboard" />
              <OptionItem
                title="Document Platform"
                path="/dashboard"
              />
              <OptionItem
                title="Supply Chain Finance Platform"
                path="/dashboard"
              />
            </div>
          </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DashBoardOptions;
