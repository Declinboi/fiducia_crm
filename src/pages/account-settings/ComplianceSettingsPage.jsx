import ComplianceLayout from "../../app/layouts/ComplianceLayout";
import DashboardLayout from "../../app/layouts/DashboardLayout";
import OperationAuthorizerLayout from "../../app/layouts/OperationAuthorizerLayout";
import OperationsInputterLayout from "../../app/layouts/OperationInputterLayout";
import AccountSettings from "./AccountSettings";
import AuthorizerSettings from "./AuthorizerSettings";
import ComplianceSettings from "./ComplianceSettings";

const ComplianceSettingsPage = () => {
  return (
    <ComplianceLayout>
      <ComplianceSettings />
    </ComplianceLayout>
  );
};

export default ComplianceSettingsPage;
