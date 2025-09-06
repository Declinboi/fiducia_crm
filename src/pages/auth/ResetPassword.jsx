import React, { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import banner from "../../assets/login/login-banner.webp";
import Form from "../../components/form/Form";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import PasswordField from "../../components/password-field/PasswordField";
import CheckBox from "../../components/checkbox/CheckBox";
import arrowRight from "../../assets/icons/arrow-right-icon.webp";
import { notify } from "../../components/Notification/CustomNotification";
import { useTranslation } from "react-i18next";

const ResetPassword = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    let newErrors = {};
    const isEmailValid = /^\S+@\S+\.\S+$/.test(userName);
    const isPasswordValid = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{1,8}$/.test(
      password
    );

    if (!userName.trim()) {
      newErrors.userName = "Username is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateInputs()) {
      console.log("Username verified successfully", { userName, password });
      navigate("/reset-password-confirm");
      notify.success("Username verified Successfully!");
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
          <Form
            onSubmit={handleSubmit}
            className="w-full sm:w-[473px] lg:w-full xl:w-[473px] 2xl:w-[573px] mx-auto flex flex-col justify-start items-start gap-10"
          >
            <div className="w-full flex flex-col justify-center items-start gap-6">
              <div className="flex self-stretch justify-between items-center">
                <h1 className="text-title font-semibold leading-[40.32px] text-[2rem] space-x-[-1.5%]">
                  Forgotten Password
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

              <div className="w-full flex flex-col justify-center items-start gap-8">
                <Input
                  label="Username"
                  type="text"
                  name="userName"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your registered username or email address"
                  error={errors.userName}
                  labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
                  inputClassName="border border-gray-five flex-grow text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-16 px-6 w-full bg-input outline-none placeholder:text-[.875rem]"
                />
              </div>
            </div>

            <Button
              type="submit"
              className={`w-full rounded-3xl h-12 lg:h-16 bg-primary text-button-text flex justify-center items-center cursor-pointer ${
                userName.trim() && password.trim()
                  ? "bg-primary"
                  : "bg-button-blur"
              }`}
              disabled={!userName.trim()} //|| !password.trim()
            >
              Send Reset Email
            </Button>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
