import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const TopBar = () => {
  const path = useLocation();
  const [currentPath, setCurrentPath] = useState("Dashboard");

  useEffect(() => {
    switch (path.pathname) {
      case "/dashboard":
        setCurrentPath("Dashboard");
        break;
      case "/dashboard/manage-leads":
        setCurrentPath("Manage Leads");
        break;
      case "/dashboard/manage-reports":
        setCurrentPath("Manage Reports");
        break;
      case "/dashboard/total-leads":
        setCurrentPath("Total Leads");
        break;
      case "/dashboard/validate-upload":
        setCurrentPath("Validate Upload");
        break;
      case "/dashboard/authorizer/manage-leads":
        setCurrentPath("Manage Leads");
        break;
      case "/dashboard/operations-inputter":
        setCurrentPath("Dashboard");
        break;
      case "/dashboard/operations-inputter/manage-leads":
        setCurrentPath("Manage Leads");
        break;
      case "/dashboard/compliance":
        setCurrentPath("Dashboard");
        break;
      case "/dashboard/compliance/manage-leads":
        setCurrentPath("Manage Leads");
        break;
        case "/dashboard/legal":
          setCurrentPath("Dashboard");
          break;
        case "/dashboard/legal/manage-leads":
          setCurrentPath("Manage Leads");
          break;
      case "/help-center":
        setCurrentPath("Help Center");
        break;
      case "/account-settings":
        setCurrentPath("Account Settings");
        break;
      case "/dashboard/authorizer/account-settings":
        setCurrentPath("Account Settings");
        break;
      case "/dashboard/operations-inputter/account-settings":
        setCurrentPath("Account Settings");
        break;
      case "/dashboard/compliance/account-settings":
        setCurrentPath("Account Settings");
        break;
        case "/dashboard/legal/account-settings":
          setCurrentPath("Account Settings");
          break;
      default:
        setCurrentPath("Dashboard");
        break;
    }
  }, [path.pathname]);

  return (
    <nav className="">
      <h1 className="font-medium leading-9 text-[1.5rem] text-title">
        {currentPath}
      </h1>
    </nav>
  );
};

export default TopBar;
