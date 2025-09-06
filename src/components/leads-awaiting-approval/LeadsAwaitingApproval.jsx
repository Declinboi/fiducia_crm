import { useState } from "react";
import Card from "../card/Card";
import SelectField from "../select-field/SelectField";
import CheckBox from "../checkbox/CheckBox";
import LeadsAwaitingApprovalTable from "../table/LeadsAwaitingApprovalTable";
import AwaitingApprovalAssignReviewLeadsTable from "../table/AwaitingApprovalAssignReviewLeadsTable";

const LeadsAwaitingApproval = ({
  setIsBulkStatus,
  isBulkStatus,
  setAwaitingApproval,
  setRejectAwaitingApproval,
}) => {
  const [approve, setApprove] = useState(false);

  return (
    <Card className="bg-white rounded-[21.6px] w-full h-[732px] flex flex-col justify-start items-start gap-4 py-6 px-4">
      <div className="w-full flex flex-col justify-start items-start gap-[17px]">
        <div className="flex flex-col lg:flex-row justify-start items-start lg:items-center w-full gap-3 py-2 pr-1 pl-3">
          <h1 className="leading-[30.24px] text-[1.5rem] font-medium text-light-text">
            Leads Awaiting Approval
          </h1>
          <div className="flex justify-center items-center gap-2">
            <div className="bg-light-text-two w-1 h-1 rounded-3xl"></div>
            <p className="text-light-text-two leading-[20.16px] font-outfit text-[1rem] font-normal">
              View leads submitted by Operations Inputters for final approval.
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-start items-start gap-4 px-1 w-full">
          <div>
            <SelectField
              // label="Assigned RM"
              type="text"
              name="assignedRm"
              // value={formData.userName}
              // onChange={handleChange}
              // error={errors.userName}
              required
              labelClassName="text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2"
              inputClassName="border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[48px] py-3 px-[11px] w-full md:w-[141px] flex justify-between items-center gap-2.5 cursor-pointer bg-gray-three outline-none bg-gray-three border border-button-border-ash"
            />
          </div>

          <div className="flex justify-center items-center gap-2 bg-gray-three border border-gray-nine px-[11px] h-[48px] rounded-2xl ">
            <CheckBox
              className={`w-5 h-5 flex justify-center items-center rounded-[5px] border transition-all ${
                approve
                  ? "bg-good border-good"
                  : "bg-white border-gray-border-seven"
              }`}
              checked={approve}
              setChecked={setApprove}
            />
            <p className="text-primary leading-[17.64px] text-[.75rem] font-normal">
              Bulk Approve
            </p>
          </div>
        </div>
        <AwaitingApprovalAssignReviewLeadsTable
          setRejectAwaitingApproval={setRejectAwaitingApproval}
          setIsBulkStatus={setIsBulkStatus}
          setAwaitingApproval={setAwaitingApproval}
          bulkSelect={approve} 
        />
      </div>
    </Card>
  );
};

export default LeadsAwaitingApproval;
