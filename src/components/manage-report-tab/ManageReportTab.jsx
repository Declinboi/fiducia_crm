import React from 'react';
import Button from '../button/Button';
import reportInactive from '../../assets/icons/report-inactive-icon.webp';
import reportActive from '../../assets/icons/report-blue-icon.webp';
import statsActive from '../../assets/icons/stats-active-icon.webp';
import statsInactive from '../../assets/icons/stats-inactive-icon.webp';

const ManageReportTab = ({ setCurrentTabClicked, currentTabClicked, setAnimateTab }) => {
  const tabs = [
    { id: 1, name: 'Onboarding Reports', active: <img width={24} height={24} src={reportActive} alt="Report Icon" />, inActive: <img width={24} height={24} src={reportInactive} alt="Report Icon" />  },
    { id: 2, name: 'Lead Summary Reports', active: <img width={24} height={24} src={reportActive} alt="Report Icon" />, inActive: <img width={24} height={24} src={reportInactive} alt="Report Icon" /> },
    { id: 3, name: 'Conversion Statistics', active: <img width={24} height={24} src={statsActive} alt="Statistics Icon" />, inActive: <img width={24} height={24} src={statsInactive} alt="Statistics Icon" />  },
    // { id: 4, name: 'Lead Reworks', icon: <PiFlagPennant size={23} className='font-medium' /> }
  ];

  return (
    <nav className='w-full h-full flex bg-white rounded-xl p-2 justify-start items-center overflow-x-auto gap-6 transition-all'>
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          onClick={() => {
            setAnimateTab(false);
            setTimeout(() => setAnimateTab(true), 10);
            setCurrentTabClicked(tab.name);
          }}
          className={`h-[56px] ${
            currentTabClicked === tab.name
              ? 'border-b-4 border-primary bg-blue-six text-primary'
              : 'text-light-text-two'
          } rounded flex justify-center items-center gap-[10.8px] transition-all text-[1rem] leading-4 font-normal font-outfit p-[10.8px] cursor-pointer`}
        >
          {currentTabClicked === tab.name ? tab.active : tab.inActive}
          <p>{tab.name}</p>
        </Button>
      ))}
    </nav>
  );
};

export default ManageReportTab;
