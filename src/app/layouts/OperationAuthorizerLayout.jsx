import React, { useState } from "react";
import OperationAuthorizerAsidebar from "../../components/asidebar/OperationAuthorizerAsidebar";

const OperationAuthorizerLayout = ({ children }) => {
  const [toggleDashboard, setToggleDashboard] = useState(false);
  return (
    <main className="flex flex-row items-start bg-dashboard-bg min-h-screen overflow-auto w-full relative">
      <OperationAuthorizerAsidebar
        toggleDashboard={toggleDashboard}
        setToggleDashboard={setToggleDashboard}
      />

      <section className={`transition-all w-full overflow-y-auto h-screen p-6`}>
        {children}
      </section>
    </main>
  );
};

export default OperationAuthorizerLayout;
