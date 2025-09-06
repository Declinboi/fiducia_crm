import React, { useEffect, useState } from 'react';
import TopBar from '../../components/topbar/TopBar';
import * as motion from "motion/react-client"
import ManageReportTab from '../../components/manage-report-tab/ManageReportTab';
import OnboardingReports from '../../components/onboarding-reports/OnboardingReports';
import LeadsHistoryDetailsReportModal from '../../components/modals/LeadsHistoryDetailsReportModal';
import { AnimatePresence } from 'motion/react';
import LeadsSummaryReports from '../../components/leads-summary-report/LeadsSummaryReports';
import ConversionStatistics from '../../components/conversion-statistics/ConversionStatistics';


const ManageReport = () => {

  const [animateTab, setAnimateTab] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [currentTabClicked, setCurrentTabClicked] = useState("Onboarding Reports");

  const [reportDetails, setReportDetails] = useState(false);
  const [summaryReports, setSummaryReports] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, [])

  useEffect(() => {
    setAnimateTab(false); 
    setTimeout(() => setAnimateTab(true), 10);
  }, [currentTabClicked]);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={animate ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: .8, ease: "easeOut" }}
      className='w-full min-h-screen flex flex-col justify-start items-start gap-12'
    >

      {/* Single Lead Modal */}
      
      <AnimatePresence initial={false}>
        {reportDetails ? (
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                key="box"
                className='fixed w-full left-0 top-0 right-0 bg-light-text/75 flex justify-center items-center z-[70] text-white p-10 lg:p-18 h-full overflow-auto'
            >
              <LeadsHistoryDetailsReportModal setReportDetails={setReportDetails} />
            </motion.div>
        ) : null}
      </AnimatePresence>



      {/* </div> */}

      <div className='flex flex-col gap-10 w-full'>

        {/* TopBar */}

        <TopBar/>


        {/* Tab */}

        <ManageReportTab
            setAnimateTab={setAnimateTab}
            currentTabClicked={currentTabClicked}
            setCurrentTabClicked={setCurrentTabClicked}
        />


        {/* Current View */}

        <motion.div
          key={currentTabClicked}
          initial={{ y: 50, opacity: 0 }}
          animate={animateTab ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='w-full'
        >
          {currentTabClicked === 'Onboarding Reports' && <OnboardingReports reportDetails={reportDetails} setReportDetails={setReportDetails} />}
          {currentTabClicked === 'Lead Summary Reports' && <LeadsSummaryReports summaryReports={summaryReports} setSummaryReports={setSummaryReports} />}
          {currentTabClicked === 'Conversion Statistics' && <ConversionStatistics />}
        </motion.div>

      </div>

    </motion.div>
  )
}

export default ManageReport