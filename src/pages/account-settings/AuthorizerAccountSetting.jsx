import DashboardLayout from "../../app/layouts/DashboardLayout";
import OperationAuthorizerLayout from "../../app/layouts/OperationAuthorizerLayout";
import OperationsInputterLayout from "../../app/layouts/OperationInputterLayout";
import AccountSettings from "./AccountSettings";
import AuthorizerSettings from "./AuthorizerSettings";

const AuthorizerAccountSettings = () => {
  return (
    <OperationAuthorizerLayout>
      <AuthorizerSettings />
    </OperationAuthorizerLayout>
  );
};

export default AuthorizerAccountSettings;
