import { useEffect, useRef, useState } from "react";
import TopBar from "../../components/topbar/TopBar";
import { AnimatePresence } from "motion/react";

import download from "../../assets/icons/download-icon.webp";
import * as motion from "motion/react-client";
import Button from "../../components/button/Button";
import NewLeadOnboardingDetails from "../../components/modals/operation-inputter-lead-onboarding/NewLeadOnboardingDetails";
import ManageLeadsAuthorizerTab from "../../components/manage-leads-authorizer-tab/ManageLeadsAuthorizerTab";
import SearchField from "../../components/search-field/SearchField";
import RangeDatePicker from "../../components/date-pickers/RangeDatePicker";
import BucketListHistoryLeadsModal from "../../components/modals/BucketListHistoryLeadsModal";
// import OperationsAuthorizerBucketList from "../../components/operations-authorizer-bucketList/OperationsAuthorizerBucketList";
import LeadsPendingAssignments from "../../components/leads-pending-assignments/LeadsPendingAssignments";
import AssignLeadsModal from "../../components/modals/AssignLeadsModal";
import LeadPendingTableAssignReviewLeadsModal from "../../components/modals/LeadPendingTableAssignReviewLeadsModal";
import LeadsPendingRework from "../../components/leads-pending-rework/LeadsPendingRework";
import UpdateLeadPendingReworkModal from "../../components/modals/UpdateLeadPendingReworkModal";
import LeadsAwaitingApproval from "../../components/leads-awaiting-approval/LeadsAwaitingApproval";
import RejectLeadsApprovalModal from "../../components/modals/RejectLeadsApprovalModal";
import AwaitingApprovalAssignReviewLeads from "../../components/modals/AwaitingApprovalAssignReviewLeads";
import PendingNotificationModal from "../../components/modals/PendingNotificationModal";
import { PiBellSimple } from "react-icons/pi";
import LegalBucketList from "../../components/LegalBucketList";
import ManageLeadsLegalTab from "../../components/manage-leads-legal/ManageLeadsLegalTab";
import SelectField from "../../components/select-field/SelectField";
import DocumentReviewCompliance from "../../components/document-review-compliance/DocumentReviewCompliance";
import DocumentReviewComplianceDetailsModal from "../../components/modals/DocumentReviewComplianceDetailsModal";
import DocumentPreviewModal from "../../components/modals/DocumentPreviewModal";
import LegalReviewStatusUpdates from "../../components/legal-review-status-updates/LegalReviewStatusUpdates";

const LegalManageLeads = () => {
  const [animateTab, setAnimateTab] = useState(true);
  const [newLead, setNewLead] = useState(false);
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState(false);
  const [clickedIndex, setClickedIndex] = useState(null);

  const [currentTabClicked, setCurrentTabClicked] = useState(
    "Legal Tasks Bucket List"
  );

  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [open, setOpen] = useState(false);
  const datePickerRef = useRef(null);


  const [bucketListModal, setBucketListModal] = useState(false);
  const [leadsPendingModal, setLeadsPendingModal] = useState(false);
  const [leadRework, setLeadRework] = useState(false);
  const [awaitingApproval, setAwaitingApproval] = useState(false);

  const [rejectAwaitingApproval, setRejectAwaitingApproval] = useState(false);

  const [deleteModal, setDeleteModal] = useState(false);
  const [isChangeStatus, setIsChangeStatus] = useState(false);
  const [isBulkStatus, setIsBulkStatus] = useState(false);

  const [docCompliance, setDocCompliance] = useState(false);

  const [showDocPreview, setShowDocPreview] = useState(false);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  useEffect(() => {
    setAnimateTab(false);
    setTimeout(() => setAnimateTab(true), 10);
  }, [currentTabClicked]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 100 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full min-h-screen flex flex-col justify-start items-start gap-12 px-4 py-6 rounded-xl"
    >
      {/* New Lead Onboarding Details */}


      <AnimatePresence initial={false}>
        {newLead ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <NewLeadOnboardingDetails
              newLead={newLead}
              setNewLead={setNewLead}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* History Leads Details */}

      <AnimatePresence initial={false}>
        {bucketListModal ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="flex justify-center items-center fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <BucketListHistoryLeadsModal
              // newLead={newLead}
              setBucketListModal={setBucketListModal}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>



      {/* Leads Pending Assignments Modal */}

      <AnimatePresence initial={false}>
        {leadsPendingModal ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="flex justify-center items-center fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <AssignLeadsModal
              // newLead={newLead}
              setLeadsPendingModal={setLeadsPendingModal}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>


      {/* Notification Modal */}

      <AnimatePresence initial={false}>
        {notification ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <PendingNotificationModal
              clickedIndex={clickedIndex}
              setClickedIndex={setClickedIndex}
              setNotification={setNotification}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Assign & Review Leads Modal */}

      <AnimatePresence initial={false}>
        {isChangeStatus ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <LeadPendingTableAssignReviewLeadsModal
              deleteModal={deleteModal}
              setDeleteModal={setDeleteModal}
              isChangeStatus={isChangeStatus}
              setIsChangeStatus={setIsChangeStatus}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Leads Pending Rework Modal */}

      <AnimatePresence initial={false}>
        {isChangeStatus ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <LeadPendingTableAssignReviewLeadsModal
              deleteModal={deleteModal}
              setDeleteModal={setDeleteModal}
              isChangeStatus={isChangeStatus}
              setIsChangeStatus={setIsChangeStatus}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Leads Pending Rework Modal */}

      <AnimatePresence initial={false}>
        {isChangeStatus ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <LeadPendingTableAssignReviewLeadsModal
              deleteModal={deleteModal}
              setDeleteModal={setDeleteModal}
              isChangeStatus={isChangeStatus}
              setIsChangeStatus={setIsChangeStatus}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Document Review & Compliance Details */}


      <AnimatePresence initial={false}>
        {docCompliance ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 text-white p-10 flex justify-center items-center h-full overflow-auto z-[99]'
          >
            <DocumentReviewComplianceDetailsModal
              docCompliance={docCompliance}
              setDocCompliance={setDocCompliance}
              showDocPreview={showDocPreview}
              setShowDocPreview={setShowDocPreview}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Document Preview Modal */}


      <AnimatePresence initial={false}>
        {showDocPreview ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 text-white p-10 flex justify-center items-center h-full z-[99]'
          >
            <DocumentPreviewModal
              showDocPreview={showDocPreview}
              setShowDocPreview={setShowDocPreview}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Awaiting Approval Assign Review Leads Modal */}

      <AnimatePresence initial={false}>
        {isBulkStatus ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <AwaitingApprovalAssignReviewLeads
              setIsBulkLead={setIsBulkStatus}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Update Lead Pending Rework Modal */}

      <AnimatePresence initial={false}>
        {leadRework ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto flex justify-center items-center"
          >
            <UpdateLeadPendingReworkModal
              leadRework={leadRework}
              setLeadRework={setLeadRework}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Reject Awaiting Approvals Modal */}

      <AnimatePresence initial={false}>
        {rejectAwaitingApproval ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto flex justify-center items-center"
          >
            <RejectLeadsApprovalModal
              setRejectAwaitingApproval={setRejectAwaitingApproval}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex flex-col gap-3 w-full">
        <div className="w-full flex justify-between items-center gap-4">
          <div className="flex gap-4 items-center">
            <TopBar />
            <div className="py-1 px-3 h-fit rounded-2xl border border-good bg-green-two text-good flex justify-center items-center gap-1">
              <div className="rounded-full w-2 h-2 bg-good"></div>
              <p className="text-[.75rem] font-outfit font-normal leading-4.5 text-good">
                {"Legal"}
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center gap-3">
            <div className="bg-gray-border-two rounded-full h-[43px] w-[1px]"></div>
            <PiBellSimple
              onClick={() => setNotification(true)}
              className="text-[1.5rem] cursor-pointer"
            />
          </div>
        </div>
        <div className="w-full my-4 h-[1.5px] bg-blue-six rounded-3xl"></div>

        <div className="w-full flex flex-col justify-start sm:justify-end items-start sm:items-center gap-6 relative">
          <ManageLeadsLegalTab
            setAnimateTab={setAnimateTab}
            currentTabClicked={currentTabClicked}
            setCurrentTabClicked={setCurrentTabClicked}
          />

          <div className="flex flex-col justify-start items-end gap-6 w-full">
            {/* Buttons */}
            {/* <div className='w-full flex flex-col sm:flex-row justify-start sm:justify-end items-start sm:items-center gap-3 lg:gap-6 relative'> */}
            {["Legal Tasks Bucket List", 'Document Review & Compliance'].includes(
              currentTabClicked
            ) ? (
              <div className="flex flex-col md:flex-row justify-start sm:justify-between items-start md:items-center gap-3 lg:gap-4 relative w-full transition-all">
                <div className="w-full sm:w-[450px]">
                  <SearchField
                    className="bg-white"
                    // label="Username"
                    type="text"
                    name="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Quick search"
                    // error={errors}
                    required
                  />
                </div>

                <RangeDatePicker
                  parentClassName="border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[54px] px-3 w-full sm:w-[333px] bg-white outline-none placeholder:text-[.75rem] flex justify-between items-center gap-3"
                  label="Assigned Date"
                  dateClassName="text-primary flex justify-start items-center gap-2 relative text-[.75rem] w-full"
                  dateRange={dateRange}
                  setDateRange={setDateRange}
                  startDate={startDate}
                  endDate={endDate}
                  open={open}
                  setOpen={setOpen}
                  datePickerRef={datePickerRef}
                />

                <div>
                  <SelectField
                    // label="Assigned RM"
                    type="text"
                    name="assignedRm"
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-12 py-3 px-[11px] w-full md:w-[141px] flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none bg-gray-three border border-button-border-ash'
                  />
                </div>

                <Button className="w-fit sm:w-[256px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-gray-twenty gap-3 text-[.875rem] leading-[17.64px] font-normal flex justify-center items-center">
                  <img
                    width={18}
                    height={18}
                    src={download}
                    alt="Download Icon"
                  />
                  Export Leads Data
                </Button>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row justify-start sm:justify-between items-start md:items-center gap-3 lg:gap-4 relative w-full transition-all">
                <div className="w-full sm:w-[450px]">
                  <SearchField
                    className="bg-white"
                    // label="Username"
                    type="text"
                    name="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Quick search"
                    // error={errors}
                    required
                  />
                </div>

                <RangeDatePicker
                  parentClassName="border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[54px] px-3 w-full sm:w-[333px] bg-white outline-none placeholder:text-[.75rem] flex justify-between items-center gap-3"
                  label="Assigned Date"
                  dateClassName="text-primary flex justify-start items-center gap-2 relative text-[.75rem] w-full"
                  dateRange={dateRange}
                  setDateRange={setDateRange}
                  startDate={startDate}
                  endDate={endDate}
                  open={open}
                  setOpen={setOpen}
                  datePickerRef={datePickerRef}
                />

                <div>
                  <SelectField
                    // label="Assigned RM"
                    type="text"
                    name="assignedRm"
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-12 py-3 px-[11px] w-full md:w-[141px] flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none bg-gray-three border border-button-border-ash'
                  />
                </div>

                <Button className="w-fit sm:w-[256px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-gray-twenty gap-3 text-[.875rem] leading-[17.64px] font-normal flex justify-center items-center">
                  <img
                    width={18}
                    height={18}
                    src={download}
                    alt="Download Icon"
                  />
                  Export Report
                </Button>
              </div>
            )}
            {/* </div> */}

            <motion.div
              key={currentTabClicked}
              initial={{ y: 50, opacity: 0 }}
              animate={animateTab ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full"
            >
              {currentTabClicked === "Legal Tasks Bucket List" && (
                <LegalBucketList
                  setBucketListModal={setBucketListModal}
                />
              )}
              {currentTabClicked === "Document Review & Compliance" && (
                <DocumentReviewCompliance docCompliance={docCompliance} setDocCompliance={setDocCompliance} />
              )}
              {currentTabClicked === "Legal Review Status Updates" && (
                <LegalReviewStatusUpdates />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LegalManageLeads;
