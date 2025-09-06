import React, { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import banner from "../../assets/login/login-banner.webp";
import Form from "../../components/form/Form";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import arrowRight from "../../assets/icons/arrow-right-icon.webp";
import { useTranslation } from "react-i18next";
import RadioOption from "../../components/radio-option/RadioOption";
import OtpInput from "../../components/input/otp";
import SelectField from "../../components/select-field/SelectField";
import SelectFieldTwo from "../../components/select-field/SelectFieldTwo";
import vector from "../../assets/icons/Vector.webp";
import frame from "../../assets/icons/Frame.webp";
import vector2 from "../../assets/icons/Vector2.webp";

const SetUp2FA = () => {
  const { t } = useTranslation();

  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState("");
  const navigate = useNavigate();
  const selectOptions = [
    {
      id: 1,
      text: "Email/SMS OTP",
      description: "Receive a one-time code via your email or phone number.",
      icon: <img width={38} height={40} src={vector} alt="Icon" />,
      url: "/2fa/email-otp",
    },
    {
      id: 2,
      text: "Authenticator App",
      description:
        "Use an app like Google Authenticator to generate secure codes.",
      icon: <img width={38} height={40} src={frame} alt=" Icon" />,
      url: "/2fa/authenticator-app",
    },
    {
      id: 3,
      text: "Security Questions",
      description:
        "Answer personal questions to verify your identity as a backup.",
      icon: <img width={38} height={40} src={vector2} alt="Icon" />,
      url: "/2fa/security-questions",
    },
  ];

  const handleContinue = () => {
    const selected = selectOptions.find((opt) => opt.text === selectedOption);
    if (selected?.url) {
      navigate(selected.url);
    }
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
                Select 2-Factor Authentication Method
              </p>
            </div>

            <div className="w-full flex flex-col justify-center items-start gap-8">
              {selectOptions.map((option) => (
                <RadioOption
                  key={option.id}
                  checked={selectedOption === option.text}
                  onChange={() => setSelectedOption(option.text)}
                  text={option.text}
                  description={option.description}
                  icon={
                    selectedOption === option.text ? option.icon : option.icon
                  }
                  textClassName={
                    selectedOption ? selectedOption !== option.text
                      ? "text-light-text-two"
                      : "text-primary" : ""
                  }
                  descriptionClassName={
                    selectedOption ? selectedOption !== option.text
                      ? ""
                      : "text-primary" : ""
                  }
                />
              ))}
            </div>
          <Button
            type="button"
            onClick={handleContinue}
            className={`w-full rounded-3xl h-12 lg:h-16 bg-primary text-button-text flex justify-center items-center cursor-pointer ${
              selectedOption ? "bg-primary" : "bg-button-blur"
            }`}
            disabled={!selectedOption}
          >
            Continue Set Up
          </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SetUp2FA;
