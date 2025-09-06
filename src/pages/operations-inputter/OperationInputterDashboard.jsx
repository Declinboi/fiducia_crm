import { useEffect, useRef, useState } from "react";
import TopBar from "../../components/topbar/TopBar";
import Card from "../../components/card/Card";
import { cardAnalytics } from "../../constants/cardAnalytics";
import ArrowTopButton from "../../components/arrow-top-button/ArrowTopButton";
import LeadStatusSubTable from "../../components/table/LeadStatusSubTable";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import SingleLeadModal from "../../components/modals/create-leads-modal/SingleLeadModal";
import BulkLeadModal from "../../components/modals/create-leads-modal/BulkLeadModal";
import LeadAssignmentTrendChart from "../../components/charts/LeadAssignmentTrendChart";
import LeadStatusBreakdownChart from "../../components/charts/LeadStatusBreakdownChart";
import SLAPerformanceChart from "../../components/charts/SlaPerformanceTrackerChart";
import { PiBellSimple, PiReceipt } from "react-icons/pi";
import PendingNotificationModal from "../../components/modals/PendingNotificationModal";
import SearchField from "../../components/search-field/SearchField";
import ArrowButton from "../../components/arrow-top-button/ArrowButton";
import GenerateOnboardingReportModal from "../../components/modals/GenerateOnboardingReportModal";
import OnboardingReportGeneratedModal from "../../components/modals/OnboardingReportGeneratedModal";
import RangeDatePicker from "../../components/date-pickers/RangeDatePicker";
// import NotificationDetails from '../../components/modals/NotificationDetails';

const Dashboard = () => {
  const [search, setSearch] = useState("");
  // const [isVisible, setIsVisible] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [isSingleLead, setIsSingleLead] = useState(false);
  const [isBulkLead, setIsBulkLead] = useState(false);
  const [notification, setNotification] = useState(false);

  const [download, setDownload] = useState(false);

  const [clickedIndex, setClickedIndex] = useState(null);
  const [isOnboardingReport, setIsOnboardingReport] = useState(false);

  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [open, setOpen] = useState(false);
  const datePickerRef = useRef(null); 

  useEffect(() => {
    function handleClickOutside(event) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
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
    setAnimate(true);
  }, []);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={animate ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full min-h-screen flex flex-col justify-start items-start gap-6 rounded-xl py-5"
    >
      {/* Single Lead Modal */}

      <AnimatePresence initial={false}>
        {isSingleLead ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <SingleLeadModal
              isSingleLead={isSingleLead}
              setIsSingleLead={setIsSingleLead}
            />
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
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <BulkLeadModal
              isBulkLead={isBulkLead}
              setIsBulkLead={setIsBulkLead}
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

      {/* Generate Onboarding Report */}

      <AnimatePresence initial={false}>
        {isOnboardingReport ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <GenerateOnboardingReportModal
              setDownload={setDownload}
              setIsOnboardingReport={setIsOnboardingReport}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Onboarding Download Modal */}

      <AnimatePresence initial={false}>
        {download ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="box"
            className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"
          >
            <OnboardingReportGeneratedModal
              setDownload={setDownload}
              setIsOnboardingReport={setIsOnboardingReport}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Notification Details Modal */}

      {/* <AnimatePresence initial={false}>
          {clickedIndex ? (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                key="box"
              >
              <NotificationDetails clicked={clickedIndex} setClicked={setClickedIndex} />
              </motion.div>
          ) : null}
      </AnimatePresence> */}

      {/* </div> */}

      <div className="flex flex-col gap-3 w-full">
        {/* TopBar */}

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

          
          <div className="w-full bg-gray-background-two rounded-full h-[1.5px]"></div>
        </div>

        {/* Buttons */}

        <div className="w-full flex flex-col sm:flex-row justify-start sm:justify-end items-start sm:items-center gap-3 lg:gap-6 relative mt-3">
          {/* <div className='relative w-full sm:w-auto'>
              <motion.button
                  className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-gray-twenty gap-3 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center'
                  onClick={() => setIsVisible(!isVisible)}
                  whileTap={{ y: 1 }}
              >
                <PiReceipt className='text-[1.5rem] text-light-text'/>
                Export dashboard data
              </motion.button>

              <AnimatePresence initial={false}>
                  {isVisible ? (
                      <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          key="box"
                      >
                        <ExportModal/>
                      </motion.div>
                  ) : null}
              </AnimatePresence>
            </div> */}

          <motion.button
            className="cursor-pointer rounded-2xl h-[56px] border border-button-border-ash bg-gray-twenty gap-2.5 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center px-6"
            onClick={() => setIsOnboardingReport(!isOnboardingReport)}
            whileTap={{ y: 1 }}
          >
            <PiReceipt size={23} className='font-medium' />
            Export dashboard data
          </motion.button>
          {/* <AnimatePresence initial={false}>
                {isVisible ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                      <ExportModal/>
                    </motion.div>
                ) : null}
            </AnimatePresence> */}
        </div>
      </div>

      {/* Analysis */}

      <div className="flex flex-col justify-center items-start w-full gap-4">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center place-items-center">
          {cardAnalytics.map((card) => (
            <Card
              key={card.id}
              className={`w-full bg-white rounded-3xl h-[150px] lg:h-[180px] p-4 lg:p-6 flex flex-col justify-between items-start`}
            >
              <div className="w-full flex justify-between items-center gap-5">
                <p className="text-light-text leading-[17.64px] font-medium font-outfit text-[.875rem]">
                  {card.name}
                </p>
                {/* {card.route && ( */}
                  <ArrowTopButton route={`/dashboard/total-leads`} />
                {/* )} */}
              </div>

              <div className="flex flex-col justify-center items-start gap-2">
                <h1 className="text-light-text leading-[30.24px] font-bold text-2xl">
                  {card.numbers}
                </h1>
                <div className="gap-2 flex justify-center items-center">
                  <div
                    className={`w-[69px] h-7 ${card.id === 1 || card.id === 2
                        ? "bg-green-two border text-green-three border-green-border"
                        : card.id === 3
                          ? "bg-gray-two border border-gray-border"
                          : card.id === 4
                            ? "bg-red-bg border border-red-border text-red-text"
                            : ""
                      } rounded-[10px] py-1 px-1.5 text-[.625rem] leading-[12.6px] font-semibold flex justify-center items-center gap-2`}
                  >
                    {card.icon}
                    {card.percentage}
                  </div>
                  <p className="text-[.875rem] font-normal font-outfit leading-[17.64px] text-gray">
                    {card.comment}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lead Status By Employee */}

        <div className="flex flex-col lg:flex-row justify-baseline items-center gap-6 w-full">
          <Card
            className={
              "bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] px-3  pt-4 pb-6 lg:py-5 w-full lg:w-[50%] rounded-3xl flex flex-col justify-start items-start gap-8 lg:h-[618px]"
            }
          >
            <div className="w-full flex flex-col md:flex-row justify-between items-start lg:items-center gap-4">
              <h1 className="text-light-text leading-[25.2px] font-medium text-xl font-outfit">
                Lead Assignment Trend 
              </h1>
              <ArrowTopButton route={`/`} />
            </div>

            <div>
            <RangeDatePicker
              parentClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[56px] px-3 w-full sm:w-[333px] bg-white outline-none placeholder:text-[.75rem] flex justify-between items-center gap-3'
              label='Assigned Date'
              dateClassName='text-primary flex justify-start items-center gap-2 relative text-[.75rem] w-full'
              dateRange={dateRange}
              setDateRange={setDateRange}
              startDate={startDate}
              endDate={endDate}
              open={open}
              setOpen={setOpen}
              datePickerRef={datePickerRef}
            />
            </div>

            <LeadAssignmentTrendChart />
          </Card>

          <Card
            className={
              "bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] px-4 lg:px-6 py-4 lg:py-5 w-full lg:w-[50%] rounded-3xl flex flex-col justify-start items-start gap-4 lg:h-[618px]"
            }
          >
            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4">
              <h1 className="text-light-text leading-[25.2px] font-medium text-xl font-outfit">
                Lead status by employee - Assigned to
              </h1>
              <ArrowTopButton route={`/`} />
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

            <LeadStatusSubTable />
          </Card>
        </div>

        {/* Lead Status Breakdown Chart */}

        <div className="flex flex-col lg:flex-row justify-baseline items-center gap-6 w-full">
          <Card
            className={
              "w-full lg:w-[84%] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] bg-white rounded-3xl p-3 lg:p-6 flex flex-col justify-start items-start gap-8"
            }
          >
            <LeadStatusBreakdownChart title={"Lead Status Breakdown"} />
          </Card>

          <Card
            className={
              "w-full shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] lg:w-[84%] bg-white rounded-3xl p-3 lg:p-6 flex flex-col justify-start items-start gap-8"
            }
          >
            <SLAPerformanceChart />
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
