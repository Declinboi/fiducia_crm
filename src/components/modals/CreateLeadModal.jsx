import React, { useState } from 'react'
import arrowRight from '../../assets/icons/arrow-right-icon.webp';
import { AnimatePresence } from 'motion/react';
import * as motion from "motion/react-client"
import SingleLeadModal from './create-leads-modal/SingleLeadModal';
import { useTranslation } from 'react-i18next';

const CreateLeadModal = ({isSingleLead, setIsSingleLead, isBulkLead, setIsBulkLead}) => {
    const { t } = useTranslation()

    // const [isVisible, setIsVisible] = useState(false);

  return (
    <div className='w-[230px] p-3 h-[136px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all z-30 absolute mt-1 flex flex-col justify-center items-start gap-2'>
        <div className='w-full'>
            <motion.button
                className=' w-full rounded-xl h-[50px] py-4 px-5 flex justify-between items-center gap-3 cursor-pointer bg-blue border border-blue-two'
                onClick={() => setIsSingleLead(true)}
                whileTap={{ y: 1 }}
            >
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-primary'>{t('dashboard.createLeadOptions.createSingleLead')}</p>
                <img width={4} height={11} src={arrowRight} alt={'Arrow Icon'} />
            </motion.button>
        </div>

        <div className='w-full'>
            <motion.button
                className=' w-full rounded-xl h-[50px] py-4 px-5 flex justify-between items-center gap-3 cursor-pointer bg-blue border border-blue-two'
                onClick={() => setIsBulkLead(true)}
                whileTap={{ y: 1 }}
            >
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-primary'>{t('dashboard.createLeadOptions.createBulkLead')}</p>
                <img width={4} height={11} src={arrowRight} alt={'Arrow Icon'} />
            </motion.button>
        </div>
    </div>
  )
}

export default CreateLeadModal