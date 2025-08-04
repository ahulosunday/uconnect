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
  cilChevronBottom,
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
  cilFilterPhoto,
  cilFilterSquare,
  cilHandPointRight,
  cilHandPointUp,
  cilHospital,
  cilIndustry,
  cilIndustrySlash,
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

const pharm = [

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
name: 'Dispense',
          to: '/PharmacyPage/',
          icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
  },
  {
    component: CNavGroup,
    name: 'Pharmacy',
    to: '#',
    icon: <CIcon icon={cilHospital} customClassName="nav-icon" />,
    items: [
  {
    component: CNavItem,
    name: 'Pharmacy Store',
    to: '/pharmacy/',
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Route',
    to: '/route/admin/',
    icon: <CIcon icon={cilHandPointUp} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Vendors',
    to: '/vendor/',
    icon: <CIcon icon={cilChevronBottom} customClassName="nav-icon" />,
  },
]
  },
  {
    component: CNavItem,
    name: 'Request',
    to: '/request/',
    icon: <CIcon icon={cilCog} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Return item',
    to: '/return/',
    icon: <CIcon icon={cilRouter} customClassName="nav-icon" />,
  },
  
]
  

export default pharm
