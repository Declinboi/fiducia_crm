import React from 'react';
import arrowUp from '../assets/icons/arrow-up-icon.webp';
import arrowDownRed from '../assets/icons/arrow-down-red-icon.webp';
import arrowDownBlack from '../assets/icons/arrow-down-black-icon.webp';

export const cardAnalytics = [
    {
        id: 1,
        name: 'Total Leads',
        numbers: '56,000',
        percentage: '10.90%',
        comment: 'from last month',
        icon: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        route: '/'
    },
    {
        id: 2,
        name: 'Completed Leads',
        numbers: '3,210',
        percentage: '8.0%',
        comment: '',
        icon: React.createElement('img', { width: 6, height: 10.5, src: arrowUp, alt: "Arrow Up" }),
        route: ''
    },
    {
        id: 3,
        name: 'Pending Leads',
        numbers: '44,000',
        percentage: '0.00%',
        comment: '',
        icon: React.createElement('img', { width: 6, height: 10.5, src: arrowDownBlack, alt: "Arrow Down" }),
        route: ''
    },
    {
        id: 4,
        name: 'Rework Leads',
        numbers: '100',
        percentage: '5.98%',
        comment: '',
        icon: React.createElement('img', { width: 6, height: 10.5, src: arrowDownRed, alt: "Arrow Down" }),
        route: ''
    },
]