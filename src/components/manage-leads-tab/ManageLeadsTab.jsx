import React from 'react';
import { FiUserMinus, FiUserPlus } from 'react-icons/fi';
import { PiReceipt } from 'react-icons/pi';
import Button from '../button/Button';
import { PiFlagPennant } from "react-icons/pi";


const ManageLeadsTab = ({ setCurrentTabClicked, currentTabClicked, setAnimateTab }) => {
  const tabs = [
    { id: 1, name: 'Awaiting Leads', icon: <FiUserMinus size={23} className='font-medium' /> },
    { id: 2, name: 'Onboarded Leads', icon: <FiUserPlus size={23} className='font-medium' /> },
    { id: 3, name: 'Pending Document Uploads', icon: <PiReceipt size={23} className='font-medium' /> },
    { id: 4, name: 'Lead Reworks', icon: <PiFlagPennant size={23} className='font-medium' /> }
  ];

  return (
    <nav className='w-full flex justify-start items-center overflow-x-auto gap-6 h-[56px] transition-all'>
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          onClick={() => {
            setAnimateTab(false);
            setTimeout(() => setAnimateTab(true), 10);
            setCurrentTabClicked(tab.name);
          }}
          className={`h-full ${
            currentTabClicked === tab.name
              ? 'border-b-4 border-primary bg-blue-six text-primary'
              : 'text-light-text-two'
          } rounded flex justify-center items-center gap-[10.8px] transition-all text-[1rem] leading-4 font-normal font-outfit p-[10.8px] cursor-pointer`}
        >
          {tab.icon}
          <p>{tab.name}</p>
        </Button>
      ))}
    </nav>
  );
};

export default ManageLeadsTab;
