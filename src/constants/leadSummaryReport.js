import React from 'react';
import arrowUp from '../assets/icons/arrow-up-icon.webp';
import arrowDownBlack from '../assets/icons/arrow-down-black-icon.webp';
import { CiClock2 } from "react-icons/ci";
import { TbCancel } from "react-icons/tb";
import { FiUserCheck, FiUserPlus } from 'react-icons/fi';
import office from '../assets/icons/office-icon.webp';
import ticket from '../assets/icons/ticket-icon.webp';


export const leadSummary = [
    {
        id: 1,
        name: 'Total leads created',
        numbers: '200',
        percentage: '10.90%',
        comment: 'from last month',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        icon: React.createElement('img', { width: 16, height: 14, src: office, alt: "Office Icon" })
    },
    {
        id: 2,
        name: 'Total leads converted',
        numbers: '139',
        percentage: '8.0%',
        comment: '',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        icon: React.createElement(FiUserCheck, { size: 18, color: '#25272E' })
    },
    {
        id: 3,
        name: 'Total leads lost',
        numbers: '14',
        percentage: '3.0%',
        comment: '',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        icon: React.createElement('img', { width: 16, height: 14, src: ticket, alt: "Ticket Icon" })
    },
    {
        id: 4,
        name: 'Avg. lead conversion time',
        numbers: '4 days',
        percentage: '0.00%',
        comment: '',
        arrow: React.createElement('img', { width: 6, height: 10.5, src: arrowDownBlack, alt: "Arrow Down" }),
        icon: React.createElement(CiClock2, { size: 18, color: '#25272E' })
    }
];
