import { AnimatePresence } from 'motion/react'
import React, { useEffect, useState } from 'react'
import * as motion from "motion/react-client"
import { LuPenLine } from 'react-icons/lu'
import cancel from '../../assets/icons/cancel-icon.webp'
import { BsCheck2Circle } from 'react-icons/bs'
import Form from '../form/Form'
import Input from '../input/Input'
import Button from '../button/Button'
import CreateLeadModalLayout from './create-leads-modal/CreateLeadModalLayout'
import SelectField from '../select-field/SelectField'
import BasicDetails from './manage-leads/BasicDetails'
import ContactPersonDetails from './manage-leads/ContactPersonDetails'
import Tab from './manage-leads/Tab'
import ActionAndFollowUp from './manage-leads/ActionAndFollowUp'

const EditManageLeads = ({editModal, setEditModal, setLeadUpdatedModal}) => {
    const [currentTab, setCurrentTab] = useState("Basic Details");
    const [animateTab, setAnimateTab] = useState(false);
    
    useEffect(() => {
      setAnimateTab(false); 
      setTimeout(() => setAnimateTab(true), 10);
    }, [currentTab]);

  return (
   <CreateLeadModalLayout>
        <div className='flex justify-between items-center w-full'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>Edit Lead Details</h1>
            <Button onClick={() => setEditModal(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
                <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                <p className='text-[.75rem] font-medium leading-[17.64px] text-light-text'>Close</p>
            </Button>
        </div>
        <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-6 xl:gap-10 h-full'>
             <Tab currentTab={currentTab} setCurrentTab={setCurrentTab} />
                <motion.div
                  key={currentTab}
                  initial={{ y: 50, opacity: 0 }}
                  animate={animateTab ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className='w-full xl:w-[82%]'
                >
                    {
                        currentTab === 'Basic Details' && (
                            <BasicDetails setCurrentTab={setCurrentTab} />
                        )
                    }

                    {
                        currentTab === 'Contact Person Details' && (
                            <ContactPersonDetails setCurrentTab={setCurrentTab} />
                        )
                    }

                    {
                        currentTab === 'Action & Follow Up' && (
                            <ActionAndFollowUp setEditModal={setEditModal} setLeadUpdatedModal={setLeadUpdatedModal} />
                        )
                    }
                    
                </motion.div>
        </div>
   </CreateLeadModalLayout>
  )
}

export default EditManageLeads