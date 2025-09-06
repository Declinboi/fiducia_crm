import { useEffect, useState } from "react";
import TopBar from "../../components/topbar/TopBar";
import * as motion from "motion/react-client";
import PropTypes from "prop-types";
import avatar from "../../assets/icons/avatar.jpg";
import changePasswordIcon from "../../assets/icons/change-password.png";
import notificationsIcon from "../../assets/icons/notification-preferences.png";
import arrowRightIcon from "../../assets/icons/arrow-right-icon-2.png";
import arrowLeftIcon from "../../assets/icons/arrow-left-icon.png";
import checker from "../../assets/icons/Checker.webp";
import Form from "../../components/form/Form";
import { notify } from "../../components/Notification/CustomNotification";
import PasswordField from "../../components/password-field/PasswordField";
import Button from "../../components/button/Button";

const actionListItems = [
  {
    label: "Change Password",
    icon: changePasswordIcon,
    action: "change-password",
  },
  {
    label: "Notification preferences",
    icon: notificationsIcon,
    action: "notification-preferences",
  },
];

const notifyListItems = [
  {
    name: "Receive Email Notifications ",
  },
  {
    name: "Receive Push and In-App Notifications",
  },
];

const ChangePassword = ({ setOpenAction }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [passwordReveal, setPasswordReveal] = useState(false);

  const validateInputs = () => {
    let newErrors = {};

    const isNewPasswordValid =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{1,8}$/.test(newPassword);
    const isConfirmNewPasswordValid =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{1,8}$/.test(confirmNewPassword);

    if (!currentPassword.trim()) {
      newErrors.currentPassword = "Current password is required!";
    }
    if (!newPassword.trim()) {
      newErrors.newPassword = "New password is required!";
    } else if (!isNewPasswordValid) {
      newErrors.newPassword =
        "New password must be 8 characters long, contain an uppercase letter, a number, and a special character.";
    }
    if (!confirmNewPassword.trim()) {
      newErrors.confirmNewPassword = "Confirm your new password!";
    } else if (!isConfirmNewPasswordValid) {
      newErrors.confirmNewPassword =
        "Confirm new password must be 8 characters long, contain an uppercase letter, a number, and a special character.";
    }

    if (currentPassword.trim() === newPassword.trim()) {
      newErrors.reusedPassword =
        "New password must be different from old password!";
    }

    if (!(newPassword.trim() === confirmNewPassword.trim())) {
      newErrors.noMatch = "New password and it's confirmation are not matching";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateInputs()) {
      console.log("Form submitted successfully", {
        currentPassword,
        newPassword,
        confirmNewPassword,
      });
      notify.success("Password changed!");
      setCurrentPassword("");
      setConfirmNewPassword("");
      setNewPassword("");
    } else {
      for (const [, value] of Object.entries(errors)) {
        notify.error(value);
      }
    }
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-[557px] h-[821px] rounded-[24px] border  border-white p-[24px]  "
    >
      <div className="w-full bg-white rounded-lg h-full px-6 py-8 flex flex-col gap-4  ">
        <div className="flex gap-6">
          <button className="cursor-pointer" onClick={() => setOpenAction("")}>
            <img src={arrowLeftIcon} alt="Arrow Left Icon" />
          </button>
          <h4 className="font-bold text-[20px] text-[#25272E]  ">
            Change Password
          </h4>
        </div>
        <div>
          <Form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <div className="mb-4"></div>
            <PasswordField
              label="Current Password"
              type={passwordReveal ? "text" : "password"}
              name="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter password"
              required
              error={errors.password}
              labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
              passwordReveal={passwordReveal}
              setPasswordReveal={setPasswordReveal}
            />

            <PasswordField
              label="New Password"
              type={passwordReveal ? "text" : "password"}
              name="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter password"
              required
              error={errors.password}
              labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
              passwordReveal={passwordReveal}
              setPasswordReveal={setPasswordReveal}
            />

            <PasswordField
              label="Confirm New Password"
              type={passwordReveal ? "text" : "password"}
              name="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Enter password"
              required
              error={errors.password}
              labelClassName="text-[1rem] leading-[20.16px] font-normal text-label flex justify-center items-center gap-1"
              passwordReveal={passwordReveal}
              setPasswordReveal={setPasswordReveal}
            />

            <Button
              type="submit"
              className="bg-blue-600 text-white font-bold w-full p-4 rounded-[24px] cursor-pointer"
            >
              Confirm password change
            </Button>
          </Form>
        </div>
      </div>
    </motion.div>
  );
};
ChangePassword.propTypes = {
  setOpenAction: PropTypes.func.isRequired,
};

const NotificationPreferences = ({ setOpenAction }) => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-[557px] h-[821px] rounded-[24px] border  border-white p-[24px]  "
    >
      <div className="w-full bg-white rounded-lg h-full px-6 py-8 flex flex-col gap-4  ">
        <div className="flex gap-6">
          <button className="cursor-pointer" onClick={() => setOpenAction("")}>
            <img src={arrowLeftIcon} alt="Arrow Left Icon" />
          </button>
          <h4 className="font-bold text-[20px] text-[#25272E]  ">
            Notification Preferences
          </h4>
        </div>
        <div>
          <Form className="flex flex-col gap-8">
            <div className="mb-4"></div>

            <div>
              <ul>
                {notifyListItems.map((item, index) => {
                  return (
                    <li
                      key={index}
                      className={`w-[476px] p-1 h-[48px] rounded-[8px]  shaodow-md`}
                    >
                      <div className="flex gap-[16px]">
                        <p className="size-6 rounded-[9px] border-[0.75px] ">
                          <img src={checker} alt="checkerIcon" />
                        </p>
                        <p className="font-normal text-[16px] text-[#777B82] w-[420px] h-[24px] ">
                          {" "}
                          {item.name}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Form>
        </div>
      </div>
    </motion.div>
  );
};

const renderActionComponent = (openAction, setOpenAction) => {
  console.log(setOpenAction);

  switch (openAction) {
    case "notification-preferences":
      return <NotificationPreferences />;
    case "change-password":
      return <ChangePassword setOpenAction={setOpenAction} />;
    default:
      return null;
  }
};

const ComplianceSettings = () => {
  const [userRole] = useState("Compliance");
  const [animate, setAnimate] = useState(false);
  const [openAction, setOpenAction] = useState("");

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={animate ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full min-h-screen flex flex-col justify-start items-start gap-12"
    >
      <div className="flex flex-col gap-10 w-full">
        {/* TopBar */}
        <div className="flex items-center gap-4">
          <TopBar />

          <div className="rounded-3xl bg-[#C0FFDC] border-1 border-solid text-[#30C075] border-[#30C075] px-2 py-1 flex items-center gap-2 text-xs">
            <div className="rounded-3xl w-2 aspect-square bg-[#30C075]"></div>
            {userRole}
          </div>
        </div>

        {/* Current View */}

        <div className="gap-16 grid grid-cols-2 w-full">
          <div>
            <div className="aspect-video bg-[#ffffff60] grid place-items-center rounded-md p-4">
              <article className="w-full h-full bg-white grid place-items-center rounded-md">
                <div className="w-26 aspect-square rounded-3xl overflow-hidden ">
                  <img
                    src={avatar}
                    alt="avatar"
                    className="object-cover -translate-y-3"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-center items-center">
                  <h3>Johndoe@myfiducia.com</h3>
                  <p className="text-neutral-500">CRM User</p>
                </div>
              </article>
            </div>

            <div>
              <ul>
                {actionListItems.map((item, index) => {
                  return (
                    <li
                      key={index}
                      className={`w-full px-4 py-3 rounded-lg my-4 ${
                        openAction === item.action
                          ? "bg-blue-200 text-[#1560BD]"
                          : "bg-white"
                      }`}
                    >
                      <button
                        className={`flex items-center justify-between w-full cursor-pointer`}
                        onClick={() => setOpenAction(item.action)}
                      >
                        <div className="flex gap-3 items-center">
                          <span>
                            <img
                              src={item.icon}
                              alt="lock icon"
                              style={{
                                filter:
                                  openAction === item.action &&
                                  "invert(20%) sepia(100%) saturate(7350%) hue-rotate(245deg) brightness(90%) contrast(100%)",
                              }}
                            />
                          </span>
                          <span>{item.label}</span>
                        </div>
                        <div>
                          <img
                            src={arrowRightIcon}
                            className="scale-75"
                            alt="arrow right icon"
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div>{renderActionComponent(openAction, setOpenAction)}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ComplianceSettings;
