import React, { Component } from 'react'
import CIcon from '@coreui/icons-react'
import {
  cibApplePay,
  cibKeybase,
  cibKhanAcademy,
  cibLivejournal,
  cibPicartoTv,
  cibQualcomm,
  cilAccountLogout,
  cilAddressBook,
  cilAppsSettings,
  cilAsterisk,
  cilBalanceScale,
  cilBank,
  cilBarChart,
  cilBaseball,
  cilBell,
  cilCalculator,
  cilCamera,
  cilChart,
  cilChartLine,
  cilChartPie,
  cilChatBubble,
  cilCheck,
  cilCheckAlt,
  cilChevronCircleLeftAlt,
  cilChevronCircleUpAlt,
  cilCloudUpload,
  cilCog,
  cilCompass,
  cilControl,
  cilCursor,
  cilDescription,
  cilDrop,
  cilExpandUp,
  cilFilterSquare,
  cilHandPointRight,
  cilHandPointUp,
  cilHospital,
  cilIndustry,
  cilIndustrySlash,
  cilLevelUp,
  cilLocationPin,
  cilLockLocked,
  cilLockUnlocked,
  cilLoopCircular,
  cilMap,
  cilMoney,
  cilNotes,
  cilPencil,
  cilPeople,
  cilPregnant,
  cilPuzzle,
  cilReportSlash,
  cilRouter,
  cilSatelite,
  cilScreenDesktop,
  cilScreenSmartphone,
  cilSettings,
  cilSpeedometer,
  cilStar,
  cilStorage,
  cilTransfer,
  cilUser,
  cilViewColumn,
  cilVoice,
  cilVoiceOverRecord,
} from '@coreui/icons'
import { CNavbarBrand, CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { compose } from 'redux'
import { iconButtonClasses } from '@mui/material'
import { BsCashCoin } from 'react-icons/bs'

const _nav = [

  {
    component: CNavItem,
    name: 'DASHBOARD',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'danger',
      text: 'Home',
    },
  },
  {
    component: CNavTitle,
    name: 'CATEGORIES',
  
  },
  //==================3
  
   {
        component: CNavItem,
        name: 'Payment',
        to: '/dashboard/1/',
        icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
        
      },
      /*
  {
component: CNavItem,
name: 'Report by User',
          to: '/per-user/',
          icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
  },
 
  {
    component: CNavGroup,
    name: 'Reporting',
    to: '#',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Self Transaction',
to: '/view/1/2',
icon: <CIcon icon={cilAddressBook} customClassName="nav-icon" />,
        
      },
        {
          component: CNavItem,
          name: 'Post to GL',
to: '/view2Post/1/2',
icon: <CIcon icon={cilLockLocked} customClassName="nav-icon" />,
          
        },
        {
          component: CNavItem,
          name: 'Report by MoP',
          to: '/per-user-mop/',
          icon: <CIcon icon={cilChatBubble} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'View Transaction Report',
          to: '/per-user-all/',
          icon: <CIcon icon={cilChartLine} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Previous Receipts',
          to: '/previous/trans/reports/',
          icon: <CIcon icon={cilTransfer} customClassName="nav-icon" />,
        },
        
         {
          component: CNavItem,
          name: 'All Transactions',
          to: '/view2Post/1/2',
          icon: <CIcon icon={cilAddressBook} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Trial Balance',
          to: '/trial-balance/1',
          icon: <CIcon icon={cilBalanceScale} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Income Statement',
          to: '/per-user-statement-position/',
          icon: <CIcon icon={cilCompass} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'General Ledger',
          to: '/journal/view/',
          icon: <CIcon icon={cibLivejournal} customClassName="nav-icon" />
        },
        {
          component: CNavItem,
          name: 'Cash Flow Statement',
          to: '/per-user-statement-performance/',
          icon: <CIcon icon={cilLoopCircular} customClassName="nav-icon" />,
        },
        ,
        {
          component: CNavItem,
          name: 'Stmt of Fin. Position',
          to: '/per-user-statement-balance-sheet/',
          icon: <CIcon icon={cilBalanceScale} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Cashbook Reports',
          to: '/per-user-statement-cashbook/',
          icon: <CIcon icon={cilCloudUpload} customClassName="nav-icon" />,
        },
      
    ]
  },

    {
   component: CNavGroup,
      name: 'Payroll Mgt',
      to: '#',
      icon: <CIcon icon={cilAppsSettings} customClassName="nav-icon" />,
      items: [
        {
          component: CNavItem,
          name: 'Progression',
          to: '/payroll/list',
          icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Salary Scale',
          to: '/salary/scale/',
          icon: <CIcon icon={cilSatelite} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Level',
          to: '/level/scale/',
          icon: <CIcon icon={cilLevelUp} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'step',
          to: '/step/scale/',
          icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
        },
        {
        to: '/ps/section/',
        component: CNavItem,
        name: 'PS Section',
        icon: <CIcon icon={cilBalanceScale} customClassName="nav-icon" />,
        }, 
        {
          to: '/ps/section/detail',
          component: CNavItem,
          name: 'PS Details',
          icon: <CIcon icon={cilBaseball} customClassName="nav-icon" />,
          },
          {
            to: '/scale/detail',
            component: CNavItem,
            name: 'Scale - wide',
            icon: <CIcon icon={cilCompass} customClassName="nav-icon" />,
            },
            {
              to: '/scale/detail/level',
              component: CNavItem,
              name: 'Level - wide',
              icon: <CIcon icon={cilCheckAlt} customClassName="nav-icon" />,
              },
              {
                to: '/scale/detail/step',
                component: CNavItem,
                name: 'Step - wide',
                icon: <CIcon icon={cilPregnant} customClassName="nav-icon" />,
                },
                {
                  to: '/scale/detail/employee',
                  component: CNavItem,
                  name: 'Employee',
                  icon: <CIcon icon={cilChevronCircleLeftAlt} customClassName="nav-icon" />,
                  },
        {
          component: CNavItem,
          name: 'Monthly Schedule',
          to: '/payroll/list',
          icon: <CIcon icon={cilMoney} customClassName="nav-icon" />,
        },
        {
          component: CNavItem,
          name: 'Payslip',
          to: '/payroll/list',
          icon: <CIcon icon={cibApplePay} customClassName="nav-icon" />,
        },
      ]
    },
    {
      component:CNavGroup,
      name: 'eVouchers',
      to: '#',
      icon: <CIcon icon={cilVoiceOverRecord} customClassName="nav-icon" />,
      items:[
        {
          component: CNavItem,
          name: 'Payment Voucher',
          to: '/payment-oucher',
          icon: <CIcon icon={cilViewColumn} customClassName="nav-icon"/>,
        },
        {
          component: CNavItem,
          name: 'Journal Voucher',
          to: '/gl-entry/add',
          icon: <CIcon icon={cilCalculator} customClassName="nav-icon"/>,
        },
        {
          component: CNavItem,
          name: 'Previous PVs',
          to: '/evoucher-previous-trans/',
          icon: <CIcon icon={cilPregnant} customClassName="nav-icon"/>,
        },
        
  
      ]
  
    },
  */
  {
    component: CNavGroup,
    name: 'Settings',
    to: '#',
    icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Chart of Account',
        to: '/chart/of/account/',
        icon: <CIcon icon={cilChart} customClassName="nav-icon" />,
        
      },
      {
        component: CNavItem,
        name: 'Banks',
        to: '/bank/',
        icon: <CIcon icon={cilBank} customClassName="nav-icon" />,
        
      },
      {
        component: CNavItem,
        name: 'Account List',
        to: '/account/',
        icon: <CIcon icon={cilCalculator} customClassName="nav-icon" />,
        
      },
      {
        component: CNavItem,
        name: 'Map Item',
        to: '/mappings/view/all',
        icon: <CIcon icon={cilMap} customClassName="nav-icon" />,
        
      },
      {
        component: CNavItem,
        name: 'Account Type',
        to: '/account/type/',
        icon: <CIcon icon={cilAccountLogout} customClassName="nav-icon" />,
        
      },
    ]
  }
  

 

 //================
]

export default _nav
