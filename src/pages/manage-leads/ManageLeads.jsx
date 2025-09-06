import React, { useEffect, useState } from 'react';
import TopBar from '../../components/topbar/TopBar';
import { AnimatePresence } from 'motion/react';

import cross from '../../assets/icons/cross-icon.webp';
import download from '../../assets/icons/download-icon.webp';
import * as motion from "motion/react-client";
import CreateLeadModal from '../../components/modals/CreateLeadModal';
import ManageLeadsTab from '../../components/manage-leads-tab/ManageLeadsTab';
import Button from '../../components/button/Button';
import AwaitLeads from '../../components/awaiting-leads/AwaitingLeads';
import OnboardedLeads from '../../components/onboarded-leads/OnboardedLeads';
import PendingDocumentUpload from '../../components/pending-document-upload/PendingDocumentUpload';
import LeadReworks from '../../components/lead-reworks/LeadReworks';
import NewLeadOnboardingDetails from '../../components/modals/operation-inputter-lead-onboarding/NewLeadOnboardingDetails';
import { PiBellSimple } from 'react-icons/pi';
import PendingNotificationModal from '../../components/modals/PendingNotificationModal';
import DeleteLeadEntry from '../../components/modals/DeleteLeadEntry';
import LeadsEntryDeletedSuccessfully from '../../components/modals/LeadsEntryDeletedSuccessfully';
import NewLeadsSubmitted from '../../components/modals/NewLeadsSubmitted';

const ManageLeads = () => {
  const [leadModal, setLeadModal] = useState(false);
  const [animateTab, setAnimateTab] = useState(true);
  const [isSingleLead, setIsSingleLead] = useState(false);
  const [newLead, setNewLead] = useState(false);
  const [notification, setNotification] = useState(false);
  const [clickedIndex, setClickedIndex] = useState(null);
  const [isDeleteLeadEntry, setIsDeleteLeadEntry] = useState(false);
  const [leadEntryDeleted, setLeadEntryDeleted] =useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false)

  const [currentTabClicked, setCurrentTabClicked] = useState("Awaiting Leads");

  useEffect(() => {
    setAnimateTab(false); 
    setTimeout(() => setAnimateTab(true), 10);
  }, [currentTabClicked]);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className='w-full min-h-screen flex flex-col justify-start items-start gap-12 py-5 rounded-xl'
    >

      {/* New Lead Onboarding Details */}

      <AnimatePresence initial={false}>
        {newLead ? (
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                key="box"
                className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto'
            >
              <NewLeadOnboardingDetails
                newLead={newLead}
                setNewLead={setNewLead}
                setIsSubmitted={setIsSubmitted}
              />            
            </motion.div>
        ) : null}
      </AnimatePresence>
      
      {/* New Lead Submitted Details */}

      <AnimatePresence initial={false}>
        {isSubmitted ? (
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                key="box"
                className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto'
            >
              <NewLeadsSubmitted
                setIsSubmitted={setIsSubmitted}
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
      
  
      {/* Delete Lead Entry Modal */}

      <AnimatePresence initial={false}>
        {isDeleteLeadEntry ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <DeleteLeadEntry
              setIsDeleteLeadEntry={setIsDeleteLeadEntry}
              setLeadEntryDeleted={setLeadEntryDeleted}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
      
      
      {/* Delete Lead Entry Modal */}

      <AnimatePresence initial={false}>
        {leadEntryDeleted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <LeadsEntryDeletedSuccessfully
              setLeadEntryDeleted={setLeadEntryDeleted}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className='flex flex-col gap-3 w-full'>
        <div className="flex flex-col gap-8 w-full">
          <div className="w-full flex justify-between items-center gap-4">
            <div className="flex gap-4 items-center">
              <TopBar />
              <div className="py-1 px-3 h-fit rounded-2xl border border-good bg-green-two text-good flex justify-center items-center gap-1">
                <div className="rounded-full w-2 h-2 bg-good"></div>
                <p className="text-[.75rem] font-outfit font-normal leading-4.5 text-good">
                  {"Operations Inputter"}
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
          <div className="w-full bg-blue-six rounded-full h-[1.5px]"></div>
        </div>

        <div className='w-full flex flex-col justify-start sm:justify-end items-start sm:items-center gap-12 relative'>
          <ManageLeadsTab
            setAnimateTab={setAnimateTab}
            currentTabClicked={currentTabClicked}
            setCurrentTabClicked={setCurrentTabClicked}
          />

          <div className='flex flex-col justify-start items-end gap-6 w-full'>
            {/* Buttons */}
            {/* <div className='w-full flex flex-col sm:flex-row justify-start sm:justify-end items-start sm:items-center gap-3 lg:gap-6 relative'> */}
              {["Awaiting Leads", "Onboarded Leads"].includes(currentTabClicked) ? (
                <div className='w-full flex flex-col sm:flex-row justify-start sm:justify-end items-start sm:items-center gap-3 lg:gap-6 relative sm:w-auto transition-all'>
                  <Button
                      className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-gray-twenty gap-3 text-[.875rem] leading-[17.64px] font-normal flex justify-center items-center'
                      // onClick={() => setIsVisible(!isVisible)}
                      // whileTap={{ y: 1 }}
                  >
                    <img width={18} height={18} src={download} alt="Download Icon" />
                    Export Leads Data
                  </Button>

                  <motion.button
                    className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-primary bg-primary text-white gap-2 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center'
                    onClick={() => setNewLead(!newLead)}
                    whileTap={{ y: 1 }}
                  >
                    <img width={12.25} height={14} src={cross} alt="Cross Icon" />
                    Add New Lead/Customer
                  </motion.button>
                </div>
              ) : (
                <Button
                    className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-gray-twenty gap-3 text-[.875rem] leading-[17.64px] font-normal flex justify-center items-center'
                    // onClick={() => setIsVisible(!isVisible)}
                    // whileTap={{ y: 1 }}
                >
                  <img width={18} height={18} src={download} alt="Download Icon" />
                  Export Leads Data
                </Button>
              )}
            {/* </div> */}

            <motion.div
              key={currentTabClicked}
              initial={{ y: 50, opacity: 0 }}
              animate={animateTab ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className='w-full'
            >
              {currentTabClicked === 'Awaiting Leads' && <AwaitLeads setIsDeleteLeadEntry={setIsDeleteLeadEntry} />}
              {currentTabClicked === 'Onboarded Leads' && <OnboardedLeads />}
              {currentTabClicked === 'Pending Document Uploads' && <PendingDocumentUpload />}
              {currentTabClicked === 'Lead Reworks' && <LeadReworks />}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ManageLeads;
