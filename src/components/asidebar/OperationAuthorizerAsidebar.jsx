import React, { useState } from "react";
import sidebar from "../../assets/fiducia-sidebar.svg";
import logo from "../../assets/fiducia-logo.svg";
import favicon from "../../assets/favicon.webp";
import { Link, NavLink } from "react-router-dom";
import { operationsAuthorizerLinks } from "../../constants/sidebarLinks";
import account from "../../assets/icons/account.webp";
import { AnimatePresence } from "motion/react";
import LogOutModal from "../modals/LogOutModal";
import * as motion from "motion/react-client";
import { IoIosArrowDown } from "react-icons/io";

const OperationAuthorizerAsidebar = ({
  toggleDashboard,
  setToggleDashboard,
}) => {
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const name = "Sycamore Contrao";

  return (
    <aside
    className={`w-[15.313rem] px-5 py-7 transition-all h-screen flex flex-col justify-between items-start`}
    >
      <div className="flex flex-col justify-center items-center gap-10 w-full">
        <div className="flex justify-between items-center gap-3 w-full">
          <div className="transition-all">
            <Link to={`/dashboard/authorizer`}>
              <img width={94.17} height={20} src={logo} alt="Fiducia Logo" />
            </Link>
          </div>
          <img
            width={24}
            height={24}
            className="cursor-pointer"
            src={sidebar}
            alt="Sidebar Icon"
          />
        </div>

        {/* <div className="flex justify-between items-center gap-3 w-full">
          <div className="transition-all">
            {toggleDashboard ? (
              <Link to={`/dashboard`}>
                <img width={20} height={20} src={favicon} alt="Fiducia Logo" />
              </Link>
            ) : (
              <Link to={`/dashboard`}>
                <img width={94.17} height={20} src={logo} alt="Fiducia Logo" />
              </Link>
            )}
          </div>
          <img
            width={24}
            height={24}
            onClick={() => setToggleDashboard((prev) => !prev)}
            className="cursor-pointer"
            src={sidebar}
            alt="Sidebar Icon"
          />
        </div> */}
        <div className="flex flex-col justify-center items-center gap-4 w-full">
          {operationsAuthorizerLinks.slice(0, 2).map((link) => (
            <NavLink
              key={link.id}
              to={link.route}
              className={({ isActive }) =>
                `${
                  isActive ? "bg-white" : "bg-transparent"
                } flex justify-start  items-center gap-[10.8px] transition-all p-2 xl:p-3 rounded-xl ${
                  toggleDashboard ? "w-auto" : "w-full xl:w-[200px]"
                }`
              }
              end
            >
              {({ isActive }) => (
                <>
                  <img
                    width={24}
                    height={24}
                    src={isActive ? link.active : link.inactive}
                    alt="Dashboard Icon"
                  />
                  <p
                    className={`${
                      toggleDashboard
                        ? "hidden opacity-0"
                        : "flex opacity-100 leading-3.5 text-[.875rem]"
                    } ${
                      isActive
                        ? "text-active font-bold"
                        : "text-inactive font-medium"
                    }`}
                  >
                    {link.name}
                  </p>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
      <div className="w-full flex flex-col gap-3">
        <div className="flex flex-col justify-center items-center gap-4 w-full overflow-hidden z-40">
          {operationsAuthorizerLinks.slice(2, 4).map((link) => (
            <NavLink
              key={link.id}
              to={link.route}
              className={({ isActive }) =>
                `${
                  isActive ? "bg-white" : "bg-transparent"
                } flex justify-start  items-center gap-[10.8px] transition-all p-3 rounded-xl ${
                  toggleDashboard ? "w-auto" : "w-full"
                }`
              }
              end
            >
              {({ isActive }) => (
                <>
                  <img
                    width={24}
                    height={24}
                    src={isActive ? link.active : link.inactive}
                    alt="Dashboard Icon"
                  />
                  <p
                    className={`${
                      toggleDashboard
                        ? "hidden opacity-0"
                        : "flex opacity-100 leading-3.5 text-[.875rem]"
                    } ${
                      isActive
                        ? "text-active font-bold"
                        : "text-inactive font-medium"
                    }`}
                  >
                    {link.name}
                  </p>
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="relative w-full">
          <motion.button
            className="w-full bg-white rounded-xl p-3 flex justify-start items-end gap-2 cursor-pointer"
            onClick={() => setIsLoggedOut(!isLoggedOut)}
            whileTap={{ y: 1 }}
          >
            <img
              width={32}
              height={32}
              src={account}
              className="rounded-3xl"
              alt="Account"
            />
            <div className="flex flex-col justify-center items-start gap-2">
              <p className="font-normal leading-[12.6px] text-[0.625rem] text-light-text">
                johndoe@gmail.com
              </p>
              <div className="flex justify-between items-center gap-3">
                <p className="text-[.75rem] leading-[15.12px] font-normal text-light-text-two">
                  {name.substring(0, 14) + "..."}
                </p>
                <IoIosArrowDown
                  size={16}
                  className={`text-light-text transition-all ${
                    isLoggedOut ? "rotate-180" : "rotate-0"
                  }`}
                />
              </div>
            </div>
          </motion.button>
          <AnimatePresence initial={false}>
            {isLoggedOut ? (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                key="box"
              >
                <LogOutModal />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
};

export default OperationAuthorizerAsidebar;
