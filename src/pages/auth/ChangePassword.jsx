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
import { SuccessModal } from "../../components/modals/AuthModal";

const ChangePassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [passwordReveal, setPasswordReveal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const validateInputs = () => {
    let newErrors = {};
    const isPasswordValid = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{1,8}$/.test(
      password
    );

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (!isPasswordValid) {
      newErrors.password =
        "Password must be at least 8 characters, include an uppercase letter, a number, and a special character.";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.confirmPassword) notify.error(newErrors.confirmPassword);
      if (newErrors.password) notify.error(newErrors.password);
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateInputs()) {
      console.log("Form submitted successfully", { password });
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/dashboard");
    notify.success("Password reset successfully!");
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

        <div className="flex flex-col justify-center items-center gap-10 w-full lg:w-1/2">
          <Form
            onSubmit={handleSubmit}
            className="w-full sm:w-[473px] lg:w-full xl:w-[473px] 2xl:w-[573px] mx-auto flex flex-col justify-start items-start gap-10"
          >
            <div className="w-full flex flex-col justify-center items-start gap-6">
              <div className="flex self-stretch justify-between items-center">
                <h1 className="text-title font-semibold leading-[40.32px] text-[2rem] space-x-[-1.5%]">
                  Change Password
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
                <PasswordField
                  label="Password"
                  type={passwordReveal ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  error={errors.password}
                  labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
                  passwordReveal={passwordReveal}
                  setPasswordReveal={setPasswordReveal}
                />

                <PasswordField
                  label="Confirm Password"
                  type={passwordReveal ? "text" : "password"}
                  name="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  error={errors.password}
                  labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
                  passwordReveal={passwordReveal}
                  setPasswordReveal={setPasswordReveal}
                />
              </div>
            </div>

            <Button
              type="submit"
              className={`w-full rounded-3xl h-12 lg:h-16 bg-primary text-button-text flex justify-center items-center cursor-pointer ${
                password.trim() ? "bg-primary" : "bg-button-blur"
              }`}
              disabled={!password.trim()}
            >
              Confirm password change
            </Button>
          </Form>
          <Link
            href={`/`}
            className="text-primary font-semibold leading-[20.16px] text-[1rem] underline"
          >
            Contact support
          </Link>
        </div>
      </div>
      <SuccessModal
        isOpen={showModal}
        onClose={handleCloseModal}
        title="Password Changed Succesfully"
        description="Your new account password has be updated successfully. You can now proceed to login with new password."
        buttonText="Proceed to Dashboard"
      />
    </section>
  );
};

export default ChangePassword;
