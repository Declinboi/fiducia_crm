import { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import banner from "../../assets/login/login-banner.webp";
import Form from "../../components/form/Form";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import PasswordField from "../../components/password-field/PasswordField";
import CheckBox from "../../components/checkbox/CheckBox";
import { notify } from "../../components/Notification/CustomNotification";
import { useTranslation } from "react-i18next";

const Signin = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [passwordReveal, setPasswordReveal] = useState(false);
  const [checked, setChecked] = useState(false);

  const validateInputs = () => {
    let newErrors = {};
    const isEmailValid = /^\S+@\S+\.\S+$/.test(userName);
    const isPasswordValid = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
      password
    ); 

    if (!userName.trim()) {
      newErrors.userName = "Email is required";
    } else if (!isEmailValid) {
      newErrors.userName = "Invalid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (!isPasswordValid) {
      newErrors.password =
        "Password must be at least 8 characters long, contain an uppercase letter, a number, and a special character.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateInputs()) {
      console.log("Form submitted successfully", { userName, password });
      navigate("/set-up-2fa");
      notify.success("Login Successful!");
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
              <h1 className="text-title font-semibold leading-[40.32px] text-[2rem] space-x-[-1.5%]">
                Sign in
              </h1>

              <div className="w-full flex flex-col justify-center items-start gap-8">
                <Input
                  label="Username"
                  type="text"
                  name="userName"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter username"
                  error={errors.userName}
                  required
                  labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
                  inputClassName="border border-gray-five flex-grow text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-16 px-6 w-full bg-input outline-none placeholder:text-[.875rem]"
                />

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
              </div>

              <div className="flex flex-col lg:flex-row gap-2 justify-between items-start lg:items-center w-full">
                <div className="flex justify-center items-center gap-3">
                  <CheckBox
                    className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-2 transition-all ${
                      checked
                        ? "bg-good border-good"
                        : "bg-white border-gray-300"
                    }`}
                    checked={checked}
                    setChecked={setChecked}
                  />
                  <p className="font-normal leading-[17.64px] text-remember-me text-[.875rem]">
                    Remember me
                  </p>
                </div>
                <Link
                  to="/reset-password"
                  className="text-primary underline text-[1rem] leading-[20.16px] font-semibold"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <Button
              type="submit"
              className={`w-full rounded-3xl h-12 lg:h-16 bg-primary text-button-text flex justify-center items-center cursor-pointer ${
                userName.trim() && password.trim()
                  ? "bg-primary"
                  : "bg-button-blur"
              }`}
              disabled={!userName.trim() || !password.trim()}
            >
              Login
            </Button>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default Signin;
