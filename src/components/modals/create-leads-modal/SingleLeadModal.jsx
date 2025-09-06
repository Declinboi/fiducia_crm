import { AnimatePresence } from 'motion/react'
import React, { useEffect, useState } from 'react'
import * as motion from "motion/react-client"
import Form from '../../form/Form'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { LuPenLine } from 'react-icons/lu'
import cancel from '../../../assets/icons/cancel-icon.webp'
import { BsCheck2Circle } from 'react-icons/bs'
import CreateLeadModalLayout from './CreateLeadModalLayout'
import SelectField from '../../select-field/SelectField'
import BasicDetails from './BasicDetails'
import Tab from './Tab'
import { useTranslation } from 'react-i18next'
import ContactPersonDetails from './ContactPersonDetails'

const SingleLeadModal = ({isSingleLead, setIsSingleLead, setIsLeadCreated }) => {
    const { t } = useTranslation()

    const [currentTab, setCurrentTab] = useState("Basic Details");
    const [animateTab, setAnimateTab] = useState(false);


    useEffect(() => {
      setAnimateTab(false); 
      setTimeout(() => setAnimateTab(true), 10);
    }, [currentTab]);


//   const navigate = useNavigate();

//   const [userName, setUserName] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState({});
//   const [passwordReveal, setPasswordReveal] = useState(false);
//   const [checked, setChecked] = useState(false);

  
//   const validateInputs = () => {
//     let newErrors = {};
//     const isEmailValid = /^\S+@\S+\.\S+$/.test(userName);
//     const isPasswordValid = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{1,8}$/.test(password);


//     if (!userName.trim()) {
//       newErrors.userName = "Email is required";
//     } else if (!isEmailValid) {
//       newErrors.userName = "Invalid email address";
//     }

//     if (!password.trim()) {
//       newErrors.password = "Password is required";
//     } else if (!isPasswordValid) {
//       newErrors.password = "Password must be 8 characters long, contain an uppercase letter, a number, and a special character.";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (validateInputs()) {
//       console.log("Form submitted successfully", { userName, password });
//       navigate("/dashboard");
//       notify.success("Login Successful!");
//     }
//   };

  return (
   <CreateLeadModalLayout>
        <div className='flex justify-between items-center w-full'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>Single Lead Onboarding Details</h1>
            <Button onClick={() => setIsSingleLead(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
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
                        <ContactPersonDetails setIsSingleLead={setIsSingleLead} setIsLeadCreated={setIsLeadCreated} />
                    )
                }  
            </motion.div>
        </div>
   </CreateLeadModalLayout>
  )
}

export default SingleLeadModal