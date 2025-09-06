import React, { useEffect, useState } from "react";
import TopBar from "../../components/topbar/TopBar";
import Button from "../../components/button/Button";
import { IoAddOutline } from "react-icons/io5";
import cross from "../../assets/icons/cross-icon.webp";
import download from "../../assets/icons/download-icon.webp";
import Card from "../../components/card/Card";
import * as motion from "motion/react-client";
import SearchField from "../../components/search-field/SearchField";
import MainManageLeads from "../../components/main-manage-leads/MainManageLeads";
import filter from "../../assets/icons/filter-icon.webp";
import { AnimatePresence } from "motion/react";
import TotalLeadsFilterModal from "../../components/modals/TotalLeadsFilterModal";
import FilterManageLeads from "../../components/modals/FilterManageLeads";
import EditManageLeads from "../../components/modals/EditManageLeads";
import ExportModal from "../../components/modals/ExportModal";
import AssignReview from "../../components/modals/AssignReview";
import DeleteSelectedModal from "../../components/modals/DeleteSelectedModal";
import LeadDetailsUpdateSuccess from "../../components/modals/LeadDetailsUpdateSuccess";
import LeadPendingTableAssignReviewLeadsModal from "../../components/modals/LeadPendingTableAssignReviewLeadsModal";

const ManageLead = () => {
  const [animate, setAnimate] = useState(false);
  const [search, setSearch] = useState("");
  const [isSortVisible, setIsSortVisible] = useState(false);
  const [newLead, setNewLead] = useState(false);

  const [editModal, setEditModal] = useState(false);
  const [assignLeadModal, setAssignLeadModal] = useState(false);
  const [leadUpdatedModal, setLeadUpdatedModal] = useState(false);

  const [isFollowUpTask, setIsFollowUpTask] = useState(false);

  const [isVisible, setIsVisible] = useState(false);
  const [isExportLeads, setIsExportLeads] = useState(false);

  // const [isAssignReview, setIsAssignReview] = useState(true);
  const [isChangeStatus, setIsChangeStatus] = useState(false);

  const [deleteModal, setDeleteModal] = useState(false);

  const [openModal, setOpenModal] = useState(null);

  const handleOpenModal = (modalName) => {
    setOpenModal(modalName);
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.closest(".modal-content")) return;
      handleCloseModal();
    };

    if (openModal) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [openModal]);

  useEffect(() => {
    setAnimate(true);
  }, []);

  // Filter

  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());

  const [checkedStatus, setCheckedStatus] = useState({
    pending: false,
    completed: false,
    rework: false,
    high: false,
    medium: false,
    low: false,
    today: false,
    thisWeek: false,
    customRange: false,
  });

  const handleApplyFilter = (newFilter) => {
    setCheckedStatus(newFilter);
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={animate ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`w-full min-h-screen flex flex-col justify-start items-start transition-all gap-6 bg-white rounded-3xl px-4 xl:px-6 py-8 ${
        editModal === true ||
        assignLeadModal === true ||
        isFollowUpTask === true ||
        isVisible === true
          ? "mb-[260px]"
          : ""
      }`}
    >
      <TopBar />

      <div className="w-full h-[1.5px] bg-blue-six rounded-3xl my-3"></div>

      {/* Edit Lead Modal */}

      <AnimatePresence initial={false}>
        {editModal ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <EditManageLeads
              editModal={editModal}
              setEditModal={setEditModal}
              setLeadUpdatedModal={setLeadUpdatedModal}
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
            <AssignReview
              deleteModal={deleteModal}
              setDeleteModal={setDeleteModal}
              isChangeStatus={isChangeStatus}
              setIsChangeStatus={setIsChangeStatus}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Lead Updated Successfully Modal */}

      <AnimatePresence initial={false}>
        {leadUpdatedModal ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <LeadDetailsUpdateSuccess
              setLeadUpdatedModal={setLeadUpdatedModal}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Delete Selected Modal */}

      <AnimatePresence initial={false}>
        {deleteModal ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-[70] text-white p-10 lg:p-18 h-full overflow-auto flex justify-center items-center"
          >
            <DeleteSelectedModal
              deleteModal={deleteModal}
              setDeleteModal={setDeleteModal}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex flex-col justify-between gap-4 w-full">
        <div className="w-full">
          <SearchField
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

        <div className="flex flex-wrap justify-start lg:justify-end items-center w-full gap-4">
          <div className="relative w-full lg:w-auto modal-content">
            <motion.button
              className="border border-button-border-ash bg-gray-three w-full xl:w-[239px] h-[48px] rounded-2xl px-4 py-3 flex justify-start items-center gap-2 font-outfit leading-6 font-normal text-[.75rem] text-light-text cursor-pointer"
              onClick={() => {
                setIsSortVisible(!isSortVisible);
                handleOpenModal("filters");
              }}
              whileTap={{ y: 1 }}
            >
              <img width={22} height={22} src={filter} alt="Filter Icon" />
              <p>Filters</p>
            </motion.button>
            <AnimatePresence initial={false}>
              {openModal === "filters" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  key="box"
                >
                  <FilterManageLeads
                    onApply={handleApplyFilter}
                    checkedStatus={checkedStatus}
                    setCheckedStatus={setCheckedStatus}
                    fromDate={fromDate}
                    setFromDate={setFromDate}
                    toDate={toDate}
                    setToDate={setToDate}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="relative w-full sm:w-auto modal-content">
            <motion.button
              className="w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-white gap-3 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center"
              onClick={() => {
                setIsExportLeads(!isExportLeads);
                handleOpenModal("export leads");
              }}
              whileTap={{ y: 1 }}
            >
              <img width={18} height={18} src={download} alt="Download Icon" />
              Export Leads data
            </motion.button>

            <AnimatePresence initial={false}>
              {openModal === "export leads" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  key="box"
                >
                  <ExportModal />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div>
            <motion.button
              className="w-[80%] sm:w-[269px] cursor-pointer rounded-2xl h-[54px] border border-primary bg-primary text-white gap-2 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center"
              onClick={() => setNewLead(true)}
              whileTap={{ y: 1 }}
            >
              <img width={12.25} height={14} src={cross} alt="Cross Icon" />
              Add New Lead/Customer
            </motion.button>

            <AnimatePresence initial={false}>
              {newLead && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  key="box"
                  className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
                >
                  {/* <AssignReview /> */}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <MainManageLeads
        checkedStatus={checkedStatus}
        openModal={openModal}
        handleOpenModal={handleOpenModal}
        editModal={editModal}
        setEditModal={setEditModal}
        assignLeadModal={assignLeadModal}
        setAssignLeadModal={setAssignLeadModal}
        isFollowUpTask={isFollowUpTask}
        setIsFollowUpTask={setIsFollowUpTask}
        isVisible={isVisible}
        setIsVisible={setIsVisible}
        isChangeStatus={isChangeStatus}
        setIsChangeStatus={setIsChangeStatus}
      />
    </motion.div>
  );
};

export default ManageLead;
