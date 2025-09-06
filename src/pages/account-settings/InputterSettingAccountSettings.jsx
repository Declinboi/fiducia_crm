import DashboardLayout from "../../app/layouts/DashboardLayout";
import OperationsInputterLayout from "../../app/layouts/OperationInputterLayout";
import AccountSettings from "./AccountSettings";
import InputterSettings from "./InputterSettings";

const InputterAccountSettings = () => {
  return (
    <OperationsInputterLayout>
      <InputterSettings />
    </OperationsInputterLayout>
  );
};

export default InputterAccountSettings;
