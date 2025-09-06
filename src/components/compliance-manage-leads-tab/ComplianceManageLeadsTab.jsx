import React from 'react';
import { FiUserPlus } from 'react-icons/fi';
import { PiReceipt } from 'react-icons/pi';
import Button from '../button/Button';
import checklistActive from '../../assets/icons/checklist-active-icon.webp';
import checklistInactive from '../../assets/icons/checklist-inactive-icon.webp';

const ComplianceManageLeadsTab = ({ setCurrentTabClicked, currentTabClicked, setAnimateTab }) => {
  const tabs = [
    { id: 1, name: 'Lead Details & History', icon: <FiUserPlus size={23} className='font-medium' /> },
    { id: 2, name: 'Document Review & Validation', active: <img width={24} height={24} src={checklistActive} alt="CheckList Icon" />, inActive: <img width={24} height={24} src={checklistInactive} alt="CheckList Icon" /> },
    { id: 3, name: 'Non-Compliance Comments & Feedback', icon: <PiReceipt size={23} className='font-medium' /> },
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
          {tab.icon}
          {currentTabClicked === tab.name ? tab.active : tab.inActive}
          <p>{tab.name}</p>
        </Button>
      ))}
    </nav>
  );
};

export default ComplianceManageLeadsTab;
