import { AnimatePresence } from 'motion/react'
import React, { useEffect, useState } from 'react'
import * as motion from "motion/react-client"
import CreateLeadModalLayout from '../create-leads-modal/CreateLeadModalLayout'
import Tab from './Tab'
import ButtonOptions from './ButtonOptions'
import BasicDetails from './BasicDetails'
import ContactPersonDetails from './ContactPersonDetails'
import BeneficiaryOwnerDetails from '../../modals/operation-inputter-lead-onboarding/BeneficiaryOwnerDetails'
import BankAccountDetails from './BankAccountDetails'
import VirtualAccountDetails from './VirtualAccountDetails'
import UserManagerDetails from './UserManagerDetails'
import SummaryAndPreview from './SummaryAndPreview'



const NewLeadOnboardingDetails = ({newLead, setNewLead, setIsSubmitted}) => {
    const [factoring, setFactoring] = useState(false);
    const [reverseFactoring, setReverseFactoring] = useState(false);
    const [buyInterest, setBuyInterest] = useState(false);
    const [currentTab, setCurrentTab] = useState("Basic Details");
    const [animateTab, setAnimateTab] = useState(false);

    useEffect(() => {
      setAnimateTab(false); 
      setTimeout(() => setAnimateTab(true), 10);
    }, [currentTab]);
  
  return (
   <CreateLeadModalLayout>
        <div className='flex flex-col xl:flex-row justify-start xl:justify-between items-start xl:items-center w-full gap-2'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>New Lead Onboarding Details</h1>
            <ButtonOptions setNewLead={setNewLead} />
        </div>
        <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-0 h-full'>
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
                            <BasicDetails factoring={factoring} setFactoring={setFactoring} reverseFactoring={reverseFactoring} setReverseFactoring={setReverseFactoring} buyInterest={buyInterest} setBuyInterest={setBuyInterest} />
                        )
                    }

                    {
                        currentTab === 'Contact Person Details' && (
                            <ContactPersonDetails />
                        )
                    }

                    {
                        currentTab === 'Beneficiary Owner Details' && (
                            <BeneficiaryOwnerDetails />
                        )
                    }

                    {
                        currentTab === 'Bank Account Details' && (
                            <BankAccountDetails/>
                        )
                    }

                    {
                        currentTab === 'Virtual Account Details' && (
                            <VirtualAccountDetails/>
                        )
                    }

                    {
                        currentTab === 'User Manager Details' && (
                            <UserManagerDetails/>
                        )
                    }

                    {
                        currentTab === 'Summary & Preview' && (
                            <SummaryAndPreview setNewLead={setNewLead} setIsSubmitted={setIsSubmitted}/>
                        )
                    }
                    
                </motion.div>
        </div>
   </CreateLeadModalLayout>
  )
}

export default NewLeadOnboardingDetails