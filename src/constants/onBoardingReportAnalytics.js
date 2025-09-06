import React from 'react';
import arrowUp from '../assets/icons/arrow-up-icon.webp';
import arrowDownRed from '../assets/icons/arrow-down-red-icon.webp';
import arrowDownBlack from '../assets/icons/arrow-down-black-icon.webp';
import { CiClock2 } from "react-icons/ci";
import { TbCancel } from "react-icons/tb";
import { FiUserPlus } from 'react-icons/fi';



export const onBoardingReportStats = [
    {
        id: 1,
        name: 'Total onboarded',
        numbers: '490',
        percentage: '10.90%',
        comment: 'from last month',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        icon: React.createElement(FiUserPlus, { size: 18, color: '#25272E' }),
        bg: 'bg-gray-two'
    },
    {
        id: 2,
        name: 'Pending approvals',
        numbers: '10',
        percentage: '8.0%',
        comment: '',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        icon: React.createElement(CiClock2, { size: 18, color: '#FB852B' }),
        bg: 'bg-orange-background'
    },
    {
        id: 3,
        name: 'Rejected profiles',
        numbers: '3',
        percentage: '0.00%',
        comment: '',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowDownBlack, alt: "Arrow Down" }),
        icon: React.createElement(TbCancel, { size: 18, color: '#FF0000' }),
        bg: 'bg-red-status'
    }
];
