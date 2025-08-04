import React, { Component } from 'react'
import CIcon from '@coreui/icons-react'
import {
  cibApplePay,
  cibKeybase,
  cibKhanAcademy,
  cibLivejournal,
  cibLogstash,
  cibPicartoTv,
  cibQualcomm,
  cilAccountLogout,
  cilAddressBook,
  cilAirplaneMode,
  cilApplicationsSettings,
  cilAppsSettings,
  cilArrowCircleRight,
  cilAsterisk,
  cilBalanceScale,
  cilBarChart,
  cilBaseball,
  cilBell,
  cilBorderRight,
  cilCalculator,
  cilCamera,
  cilCash,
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
  cilEducation,
  cilExpandUp,
  cilFilterPhoto,
  cilFilterSquare,
  cilHandPointRight,
  cilHandPointUp,
  cilHome,
  cilHospital,
  cilIndustry,
  cilIndustrySlash,
  cilInputHdmi,
  cilKeyboard,
  cilLevelUp,
  cilLocationPin,
  cilLockLocked,
  cilLockUnlocked,
  cilLoopCircular,
  cilMoney,
  cilNewspaper,
  cilNotes,
  cilPaperclip,
  cilPencil,
  cilPeople,
  cilPlant,
  cilPregnant,
  cilPuzzle,
  cilReportSlash,
  cilRouter,
  cilSatelite,
  cilScreenDesktop,
  cilScreenSmartphone,
  cilSettings,
  cilSmilePlus,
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

const nhis = [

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
 
   {
      component: CNavGroup,
      name: 'PATIENT MGT',
      to: '#',
      icon: <CIcon icon={cilHospital} customClassName="nav-icon" />,
      items: [
        {
           component: CNavItem,
           name: 'NHIS',
                     to: '/NhisDialog/',
                     icon: <CIcon icon={cilInputHdmi} customClassName="nav-icon" />,
        
        },
      
        ]
   },
   
   {
           component: CNavItem,
           name: 'CLAIMS',
                     to: '/',
                     icon: <CIcon icon={cilApplicationsSettings} customClassName="nav-icon" />,
        
        },
        {
           component: CNavItem,
           name: 'REPORTS',
                     to: '/',
                     icon: <CIcon icon={cilSmilePlus} customClassName="nav-icon" />,
        
        },

      {
      component: CNavGroup,
      name: 'INSURANCE SETTINGS',
      to: '#',
      icon: <CIcon icon={cilIndustry} customClassName="nav-icon" />,
      items: [
        {
           component: CNavItem,
           name: 'Plans',
                     to: '/hmoplan/',
                     icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
        
        },
         {
           component: CNavItem,
           name: 'HMO',
                     to: '/hmo',
                     icon: <CIcon icon={cilHome} customClassName="nav-icon" />,
        
        },
         {
           component: CNavItem,
           name: 'Sub-Type',
                     to: '/gifshipPackage',
                     icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
        
        },
         {
           component: CNavItem,
           name: 'HMO Type',
                     to: '/gifship-list',
                     icon: <CIcon icon={cilPlant} customClassName="nav-icon" />,
        
        },
         {
           component: CNavItem,
           name: 'Insurance',
                     to: '/insurance',
                     icon: <CIcon icon={cilCheck} customClassName="nav-icon" />,
        
        },
        {
           component: CNavItem,
           name: 'Med. Facilities',
                     to: '/hospitals',
                     icon: <CIcon icon={cilHospital} customClassName="nav-icon" />,
        
        },
      
        ]
   },
        
]
export default nhis