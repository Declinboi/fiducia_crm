import React from 'react';
import Button from '../button/Button';
import checkListInactive from '../../assets/icons/checklist-inactive-icon.webp';
import checkListActive from '../../assets/icons/checklist-active-icon.webp';
import reportActive from '../../assets/icons/report-blue-icon.webp';
import statsActive from '../../assets/icons/stats-active-icon.webp';
import statsInactive from '../../assets/icons/stats-inactive-icon.webp';
import brushInactive from '../../assets/icons/brush-inactive-icon.webp';
import brushActive from '../../assets/icons/brush-active-icon.webp';
import { PiFlagPennant, PiUserCheck } from 'react-icons/pi';

const ManageLeadsAuthorizerTab = ({ setCurrentTabClicked, currentTabClicked, setAnimateTab }) => {
  const tabs = [
    { id: 1, name: 'Operations Authorizer Bucket List', active: <img width={24} height={24} src={brushActive} alt="Brush Icon" />, inActive: <img width={24} height={24} src={brushInactive} alt="Brush Icon" />  },
    { id: 2, name: 'Leads Pending Assignments', active: <img width={24} height={24} src={checkListActive} alt="CheckList Icon" />, inActive: <img width={24} height={24} src={checkListInactive} alt="CheckList Icon" /> },
    { id: 3, name: 'Leads Awaiting Approval', icon: <PiUserCheck size={23} className='font-medium' />  },
    { id: 4, name: 'Leads Pending Rework', icon: <PiFlagPennant size={23} className='font-medium' />  },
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
          {tab.icon}
          <p>{tab.name}</p>
        </Button>
      ))}
    </nav>
  );
};

export default ManageLeadsAuthorizerTab;
