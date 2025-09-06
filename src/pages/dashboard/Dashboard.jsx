import React, { useEffect, useRef, useState } from 'react';
import TopBar from '../../components/topbar/TopBar';
import cross from '../../assets/icons/cross-icon.webp';
import download from '../../assets/icons/download-icon.webp';
import Card from '../../components/card/Card';
import { cardAnalytics } from '../../constants/cardAnalytics';
import LeadStatusChart from '../../components/charts/LeadStatusChart';
import DashboardFilters from '../../components/filters/DashboardFilters';
import LeadStatusCount from '../../components/charts/LeadStatusCount';
import SearchField from '../../components/search-field/SearchField';
import ArrowTopButton from '../../components/arrow-top-button/ArrowTopButton';
import LeadStatusSubTable from '../../components/table/LeadStatusSubTable';
import LeadStatusOverall from '../../components/charts/LeadStatusOverall';
import ExportModal from '../../components/modals/ExportModal';
import { AnimatePresence } from 'motion/react';
import * as motion from "motion/react-client"
import CreateLeadModal from '../../components/modals/CreateLeadModal';
import SingleLeadModal from '../../components/modals/create-leads-modal/SingleLeadModal';
import BulkLeadModal from '../../components/modals/create-leads-modal/BulkLeadModal';
import LeadStatusOverallModal from '../../components/modals/LeadStatusOverallModal';
import ArrowButton from '../../components/arrow-top-button/ArrowButton';
import { FaXmark } from "react-icons/fa6";
import { useTranslation } from 'react-i18next';
import PendingNotificationModal from '../../components/modals/PendingNotificationModal';
import { PiBellSimple } from 'react-icons/pi';
import NewLeadCreated from '../../components/modals/create-leads-modal/NewLeadCreated';


const Dashboard = () => {

  const { t } = useTranslation();

  const [search, setSearch] = useState('');
  // const [isVisible, setIsVisible] = useState(false);
  // const [leadModal, setLeadModal] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [isSingleLead, setIsSingleLead] = useState(false);
  const [isBulkLead, setIsBulkLead] = useState(false);
  const [statusOverallModal, setStatusOverallModal] = useState(false);
  const [clickedIndex, setClickedIndex] = useState(null);
  const [notification, setNotification] = useState(false);
  const [isLeadCreated, setIsLeadCreated] = useState(false);

  const [openModal, setOpenModal] = useState(null);

  const handleOpenModal = (modalType) => {
    setOpenModal(modalType);
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };

  // Close modal when clicking outside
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



  const setEventTrue = () => {
    setStatusOverallModal(true)
  }

  const setEventFalse = () => {
    setStatusOverallModal(false)
  }
  useEffect(() => {
    setAnimate(true);
  }, [])

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={animate ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: .8, ease: "easeOut" }}
      className='w-full min-h-screen flex flex-col justify-start items-start gap-12'
    >

      {/* Single Lead Modal */}

      <AnimatePresence initial={false}>
        {isSingleLead ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto'
          >
            <SingleLeadModal isSingleLead={isSingleLead} setIsSingleLead={setIsSingleLead} setIsLeadCreated={setIsLeadCreated} />
          </motion.div>
        ) : null}
      </AnimatePresence>



      {/* Bulk Lead Modal */}

      <AnimatePresence initial={false}>
        {isBulkLead ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto'
          >
            <BulkLeadModal isBulkLead={isBulkLead} setIsBulkLead={setIsBulkLead} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Lead Created Modal */}

      <AnimatePresence initial={false}>
        {isLeadCreated ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto'
          >
            <NewLeadCreated setIsLeadCreated={setIsLeadCreated} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Lead Status Overall Modal */}

      <AnimatePresence initial={false}>
        {statusOverallModal ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="box"
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 p-10 lg:p-18 h-full overflow-auto flex justify-center items-center'
          >
            <Card className={'bg-white px-4 p-6 lg:p-8 w-full xl:w-[1253px] rounded-3xl flex flex-col justify-start items-center gap-14 h-full xl:h-[690px] relative'}>
              <div className='w-full flex flex-col md:flex-row justify-between items-start lg:items-center gap-4'>
                <h1 className='text-light-text leading-[25.2px] font-medium text-xl font-outfit'>Lead status by employee - Overall summary</h1>
                <div className='cursor-pointer w-8 h-8 bg-gray-two rounded-xl flex justify-center items-center p-2'>
                  <FaXmark size={18} onClick={setEventFalse} route={`/`} />
                </div>
              </div>
              <LeadStatusOverallModal />
            </Card>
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
            className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto'
          >
            <PendingNotificationModal clickedIndex={clickedIndex} setClickedIndex={setClickedIndex} setNotification={setNotification} />
          </motion.div>
        ) : null}
      </AnimatePresence>


      {/* </div> */}

      <div className='flex flex-col gap-3 w-full'>
        {/* TopBar */}

        <div className='w-full flex justify-between items-center gap-4'>
          <div className='flex justify-start items-center gap-4'>
            <TopBar />
            <div className='py-1 px-3 rounded-2xl border border-good bg-green-two text-good flex justify-center items-center gap-1'>
              <div className='rounded-3xl w-2 h-2 bg-good'></div>
              <p className='text-[.75rem] font-outfit font-normal leading-4.5 text-good'>{t('common.roles.relationshipManager')}</p>
            </div>
          </div>

          <div className='flex justify-center items-center gap-3'>
            <div className='bg-gray-border-two rounded-3xl h-[43px] w-[1px]'></div>
            <PiBellSimple onClick={() => setNotification(true)} className='text-[1.5rem] cursor-pointer' />
          </div>
        </div>

        {/* Buttons */}

        <div className='w-full flex flex-col sm:flex-row justify-start sm:justify-end items-start sm:items-center gap-3 lg:gap-6 relative'>
          <div className='relative w-full sm:w-auto modal-content'>
            <motion.button
              className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-white gap-3 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center'
              onClick={() => {
                // setIsVisible(!isVisible)
                handleOpenModal("export data")
              }}
              whileTap={{ y: 1 }}
            >
              <img width={18} height={18} src={download} alt="Download Icon" />
              {t('common.buttons.exportDashboardData')}
            </motion.button>

            <AnimatePresence initial={false}>
              {openModal === "export data" ? (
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


          <div className='relative w-full sm:w-auto modal-content'>
            <motion.button
              className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-primary bg-primary text-white gap-2 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center'
              onClick={() => {
                // setLeadModal(!leadModal)
                handleOpenModal("create leads")
              }}
              whileTap={{ y: 1 }}
            >
              <img width={12.25} height={14} src={cross} alt="Cross Icon" />
              {t('common.buttons.createNewLead')}
            </motion.button>

            <AnimatePresence initial={false}>
              {openModal === "create leads" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  key="box"
                >
                  <CreateLeadModal isSingleLead={isSingleLead} setIsSingleLead={setIsSingleLead} isBulkLead={isBulkLead} setIsBulkLead={setIsBulkLead} />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Analysis */}

      <div className='flex flex-col justify-center items-start w-full gap-4'>
        <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center place-items-center'>
          {
            cardAnalytics.map((card) => (
              <Card key={card.id} className={`w-full bg-white rounded-3xl h-[150px] lg:h-[180px] p-4 lg:p-6 flex flex-col justify-between items-start ${card.id === 1 && 'shadow-[0px_4px_8px_0px_rgba(0,0,0,0.03)]'}`}>
                <div className='w-full flex justify-between items-center gap-5'>
                  <p className='text-light-text leading-[17.64px] font-medium font-outfit text-[.875rem]'>{card.name}</p>
                  {
                    card.route && (
                      <ArrowTopButton route={`/dashboard/total-leads`} />
                    )
                  }
                </div>

                <div className='flex flex-col justify-center items-start gap-2'>
                  <h1 className='text-light-text leading-[30.24px] font-bold text-2xl'>{card.numbers}</h1>
                  <div className='gap-2 flex justify-center items-center'>
                    <div className={`w-[69px] h-7 ${card.id === 1 || card.id === 2 ? ('bg-green-two border text-green-three border-green-border') : card.id === 3 ? ('bg-gray-two border border-gray-border') : card.id === 4 ? ('bg-red-bg border border-red-border text-red-text') : ''} rounded-[10px] py-1 px-1.5 text-[.625rem] leading-[12.6px] font-semibold flex justify-center items-center gap-2`}>
                      {card.icon}
                      {card.percentage}
                    </div>
                    <p className='text-[.875rem] font-normal font-outfit leading-[17.64px] text-gray'>{card.comment}</p>
                  </div>
                </div>
              </Card>
            ))
          }
        </div>

        {/* Lead Status By Percentage */}

        <div className='flex flex-col lg:flex-row justify-center items-start w-full gap-6'>
          <Card className={'w-full lg:w-[84%] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.03)] h-[573px] rounded-3xl p-3 lg:p-6 flex flex-col justify-start items-start gap-8'}>
            <LeadStatusChart />
          </Card>
          <Card className={'w-full lg:w-[26%] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.03)] xl:h-[573px] rounded-3xl p-5 flex flex-col justify-start items-start gap-8'}>
            <DashboardFilters />
          </Card>
        </div>

        {/* Lead Status By Count */}

        <Card className={'w-full p-4 lg:p-6 bg-white lg:h-[440px] rounded-3xl flex flex-col justify-start items-start gap-8 '}>
          <LeadStatusCount />
        </Card>

        {/* Lead Status By Employee */}

        <div className='flex flex-col lg:flex-row justify-baseline items-center gap-6 w-full'>
          <Card className={'bg-white px-4 lg:px-6 py-4 lg:py-5 w-full lg:w-[50%] rounded-3xl flex flex-col justify-start items-start gap-6 lg:h-[618px]'}>
            <div className='w-full flex flex-col md:flex-row justify-between items-center gap-4'>
              <h1 className='text-light-text leading-[25.2px] font-medium text-xl font-outfit'>Lead status by employee - Assigned to</h1>
              {/* <ArrowTopButton route={`/`} /> */}
            </div>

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

            <LeadStatusSubTable search={search} />
          </Card>

          <Card className={'bg-white px-4 lg:px-6 pt-4 pb-6 lg:py-5 w-full lg:w-[50%] rounded-3xl flex flex-col justify-start items-start gap-8 lg:h-[618px]'}>
            <div className='w-full flex flex-col md:flex-row justify-between items-start lg:items-center gap-4'>
              <h1 className='text-light-text leading-[25.2px] font-medium text-xl font-outfit'>Lead status by employee - Overall summary</h1>
              <ArrowButton setEventTrue={setEventTrue} className='cursor-pointer' />
            </div>

            <LeadStatusOverall />
          </Card>
        </div>
      </div>
    </motion.div>
  )
}

export default Dashboard