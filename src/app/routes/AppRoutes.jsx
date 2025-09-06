import React from "react";
import { Route, Routes } from "react-router-dom";
import Signin from "../../pages/auth/Signin";
import AttemptLimitReached from "../../pages/auth/AttemptLimitReached";
import ResetPassword from "../../pages/auth/ResetPassword";
import ResetPasswordConfirm from "../../pages/auth/ResetPasswordConfirm";
import DashboardPage from "../../pages/dashboard/DashboardPage";
import TotalLeads from "../../pages/total-leads/TotalLeadsPage";
import ValidateUploadPage from "../../pages/validate-upload/ValidateUploadPage";
import OperationsInputterDashboard from "../../pages/operations-inputter/OperationsInputterDashboard";
import ManageLeadsPage from "../../pages/manage-leads/ManageLeadsPage";
import ManageLeadPage from "../../pages/manage-lead/ManageLeadPage";
import ComplianceManageLeadsPage from "../../pages/compliance-manage-leads/ComplianceManageLeadsPage";
import ManageReportsPage from "../../pages/manage-reports/ManageReportsPage";
import OperationAuthorizerPage from "../../pages/operation-authorizers-manage-leads/OperationAuthorizerPage";
import ChangePassword from "../../pages/auth/ChangePassword";
import AccountSettingsPage from "../../pages/account-settings/AccountSettingsPage";
import SetUp2FA from "../../pages/auth/SetUp2FA";
import SecurityQuestionStep from "../../pages/auth/SecurityQuestionStep";
import EmailOtpVerify from "../../pages/auth/EmailOtpVerify";
import AppOtpVerify from "../../pages/auth/AppOptVerify";
import DashBoardOptions from "../../pages/dashboard/DashboardOptions";
import InputterAccountSettings from "../../pages/account-settings/InputterSettingAccountSettings";
import AuthorizerAccountSettings from "../../pages/account-settings/AuthorizerAccountSetting";
import OperationsAuthorizerDashboard from "../../pages/operation-authorizers-manage-leads/OperationAuthorizerDashboard";
import ComplianceSettingsPage from "../../pages/account-settings/ComplianceSettingsPage";
import ComplianceDashboardPage from "../../pages/compliance-manage-leads/ComplianceDashboardPage";
import LegalDashboardPage from "../../pages/legal/LegalDashboardPage";
import LegalManageLeadPage from "../../pages/legal/LegalManageLeadPage";
import LegalSettingPage from "../../pages/account-settings/LagalSettingPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/">
        <Route index element={<Signin />}></Route>
        <Route
          path="attempt-exceeded"
          element={<AttemptLimitReached />}
        ></Route>
        <Route path="change-password" element={<ChangePassword />}></Route>
        <Route
          path="/2fa/security-questions"
          element={<SecurityQuestionStep />}
        ></Route>
        <Route path="/2fa/email-otp" element={<EmailOtpVerify />}></Route>
        <Route path="/2fa/authenticator-app" element={<AppOtpVerify />}></Route>
        <Route path="reset-password" element={<ResetPassword />}></Route>
        <Route
          path="reset-password-confirm"
          element={<ResetPasswordConfirm />}
        ></Route>

        <Route path="set-up-2fa" element={<SetUp2FA />}></Route>

        <Route path="dashboard-options" element={<DashBoardOptions />}></Route>

        <Route
          path="account-settings"
          element={<AccountSettingsPage />}
        ></Route>

        {/* Relationship manager */}

        <Route path="dashboard">
          <Route index element={<DashboardPage />}></Route>
          <Route path="manage-leads" element={<ManageLeadPage />}></Route>
          <Route path="manage-reports" element={<ManageReportsPage />}></Route>
        </Route>

        <Route path="dashboard/total-leads" element={<TotalLeads />}></Route>
        <Route
          path="dashboard/validate-upload"
          element={<ValidateUploadPage />}
        ></Route>

        {/* Compliance routes */}

        <Route path="dashboard/compliance">
          <Route index element={<ComplianceDashboardPage />}></Route>
          <Route
            path="manage-leads"
            element={<ComplianceManageLeadsPage />}
          ></Route>
          <Route
            path="account-settings"
            element={<ComplianceSettingsPage />}
          ></Route>
        </Route>

        {/* Legal routes */}

        <Route path="dashboard/legal">
          <Route index element={<LegalDashboardPage />}></Route>
          <Route path="manage-leads" element={<LegalManageLeadPage />}></Route>
          <Route
            path="account-settings"
            element={<LegalSettingPage />}
          ></Route>
        </Route>

        {/* Operations Inputter  */}

        <Route path="dashboard/operations-inputter">
          <Route index element={<OperationsInputterDashboard />}></Route>
          <Route path="manage-leads" element={<ManageLeadsPage />}></Route>
          <Route
            path="account-settings"
            element={<InputterAccountSettings />}
          ></Route>
        </Route>

        {/* Operations Authorizer */}

        <Route path="dashboard/authorizer">
          <Route index element={<OperationsAuthorizerDashboard />}></Route>
          <Route
            path="manage-leads"
            element={<OperationAuthorizerPage />}
          ></Route>
          <Route
            path="account-settings"
            element={<AuthorizerAccountSettings />}
          ></Route>
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
