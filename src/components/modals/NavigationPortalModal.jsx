import arrowRight from '../../assets/icons/arrow-right.webp';
import * as motion from "motion/react-client"
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const NavigationPortalModal = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const portals = [
        {
            image: "",
            name: "Bidding Portal",
            location: "/dashboard"
        },
        {
            image: "",
            name: "CRM Portal",
            location: "/dashboard"
        },
        {
            image: "",
            name: "Financier Portal",
            location: "/dashboard"
        },
        {
            image: "",
            name: "Another Portal",
            location: "/dashboard"
        },
    ]

  return (
    <div className='w-[370px] p-8 h-[320px] bg-white rounded-4xl border-5 border-dashboard-bg transition-all z-30 absolute mt-1 flex flex-col justify-center items-start gap-8'>
        <div className='w-full'>
            <motion.button
                className=' w-full h-10 flex justify-between items-center gap-1 cursor-pointer'
                onClick={() => navigate("")}
                whileTap={{ scale: 0.8 }}
            >
                <div className='px-1.5 gap-1 items-center flex'>
                    <p className='font-outfit font-normal text-base text-title'>{t('dashboard.createLeadOptions.createSingleLead')}</p>
                </div>
                <div className='h-8 w-8 items-center justify-center flex'>
                    <img width={5} height={10} src={arrowRight} alt={'Arrow Icon'} />
                </div>
            </motion.button>
        </div>
    </div>
  )
}

export default NavigationPortalModal