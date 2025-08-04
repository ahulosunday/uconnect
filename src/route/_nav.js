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
   /*
  {
    component: CNavTitle,
    name: 'CATEGORIES',
  
  },

 
  {
component: CNavItem,
name: 'Report by User',
          to: '/per-user/',
          icon: <CIcon icon={cilBarChart} customClassName="nav-icon" />,
  },
  {
    component: CNavGroup,
    name: 'Hospitals Mgt',
    to: '#',
    icon: <CIcon icon={cilHospital} customClassName="nav-icon" />,
    items: [
  {
    component: CNavItem,
    name: 'Patients',
    to: '/patient/',
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Out-Patients',
    to: '/out-patient/',
    icon: <CIcon icon={cilHandPointUp} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Staff',
    to: '/staff/',
    icon: <CIcon icon={cilFilterSquare} customClassName="nav-icon" />,
  },
 
]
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
      icon: <CIcon icon={cilAirplaneMode} customClassName="nav-icon" />,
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

  {
    component: CNavGroup,
    name: 'Insurance Mgt',
    to: '#',
    icon: <CIcon icon={cilIndustry} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Insurance List',
        to: '/insurance/list/2',
        icon: <CIcon icon={cilIndustrySlash} customClassName="nav-icon" />,
      },
      {
        component: CNavItem,
        name: 'Insurance',
        to: '/insurance/list',
        icon: <CIcon icon={cilIndustrySlash} customClassName="nav-icon" />,
      },
      {
        component: CNavItem,
        name: 'Reports',
        to: '/insurance/reports',
        icon: <CIcon icon={cilChevronCircleLeftAlt} customClassName="nav-icon" />,
      },
      {
        component: CNavItem,
        name: 'Settings',
        to: '/insurance/settings',
        icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
      },
    ]

  },
   {
    component: CNavGroup,
    name: 'Gifship mgt',
    to: '#',
    icon: <CIcon icon={cilScreenDesktop} customClassName="nav-icon" />,
    items: [
  {
    component: CNavItem,
    name: 'Enrolement',
    to: '/form/register',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
  },
  
  {
    component: CNavItem,
    name: 'PHC',
    to: '/hospitals',
    icon: <CIcon icon={cilHospital} customClassName="nav-icon" />,
  },
  //=======================
  {
    component: CNavItem,
    name: 'Payment',
    to: '/user-rrr/',
    icon: <CIcon icon={cilMoney} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Renewal',
    to: '/renewal/rrr/',
    icon: <CIcon icon={cilMoney} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Generate Payment',
    to: '/user-rrr/generate/payment',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
  },
    {
    component: CNavItem,
    name: 'HMOs',
    to: '/hmo',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Insurance',
    to: '/insurance',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
  }
   
  //=================3
  ,
   {
    component: CNavGroup,
    name: 'Reports',
    to: '#',
    icon: <CIcon icon={cibKeybase} customClassName="nav-icon" />,
    items: [
{
  component: CNavItem,
  name: 'Enrolees',
  to: '/',
  icon: <CIcon icon={cilNewspaper} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'Transactions',
  to: '/',
  icon: <CIcon icon={cilKeyboard} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'Others',
  to: '/',
  icon: <CIcon icon={cibLogstash} customClassName="nav-icon" />
},

    ]
  }
   ]
   },
*/
  {
    component: CNavTitle,
    name: 'Settings',
  },
  {
    component: CNavGroup,
    name: 'Programme Settings',
    to: '#',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
{
  component: CNavItem,
  name: 'Programme',
  to: '/gifship-list',
  icon: <CIcon icon={cilFilterPhoto} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'Package',
  to: '/gifshipPackage',
  icon: <CIcon icon={cilPaperclip} customClassName="nav-icon" />
},

    ]
  },
  {
    component: CNavGroup,
    name: 'Location Settings',
    to: '#',
    icon: <CIcon icon={cilLocationPin} customClassName="nav-icon" />,
    items: [
{
  component: CNavItem,
  name: 'Countries',
  to: '/country',
  icon: <CIcon icon={cilCompass} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'Regions',
  to: '/region',
  icon: <CIcon icon={cilBorderRight} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'States',
  to: '/state',
  icon: <CIcon icon={cilSatelite} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'LGAs',
  to: '/lga',
  icon: <CIcon icon={cilLocationPin} customClassName="nav-icon" />
},
{
  component: CNavItem,
  name: 'Wards',
  to: '/ward',
  icon: <CIcon icon={cilArrowCircleRight} customClassName="nav-icon" />
},

    ],
  },
 //===== 
   {
    component: CNavGroup,
    name: 'Account Settings',
    to: '#',
    icon: <CIcon icon={cilMoney} customClassName="nav-icon" />,
    items: [{
      component: CNavItem,
  name: 'Chart of Account',
  to: '/chart/of/account/',
   icon: <CIcon icon={cilChart} customClassName="nav-icon" />
    },
    {
      component: CNavItem,
  name: 'Bank',
  to: '/bank/',
   icon: <CIcon icon={cilChartLine} customClassName="nav-icon" />
    },
    {
      component: CNavItem,
  name: 'Account',
  to: '/account/',
   icon: <CIcon icon={cilCheckAlt} customClassName="nav-icon" />
    },
    {
      component: CNavGroup,
      name: 'Map Settings',
      to: '#',
      icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
      items: [
       {
        
        component: CNavItem,
        name: 'Mapped Items',
        to: '/mappings/view/all',
         icon: <CIcon icon={cilVoice} customClassName="nav-icon" />
       },
    
    {
      component: CNavItem,
  name: 'Drugs',
  to: '/drug/mappings/',
   icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />
    },
    
    {
      component: CNavItem,
  name: 'Investigation',
  to: '/investigation/mappings',
   icon: <CIcon icon={cilChartLine} customClassName="nav-icon" />
    },
    
    {
      component: CNavItem,
  name: 'Services',
  to: '/service/mappings/',
   icon: <CIcon icon={cilChevronCircleUpAlt} customClassName="nav-icon" />
    },
   
    {
      component: CNavItem,
  name: 'Tests',
  to: '/test/mappings/',
   icon: <CIcon icon={cilBaseball} customClassName="nav-icon" />
    },
    
  ]},
    {
      component: CNavItem,
  name: 'Type of Account',
  to: '/account/type/',
   icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />
    }
]
},
   {
    component: CNavGroup,
    name: 'User Settings',
    to: '#',
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />,
    items: [
     
  {
  component: CNavItem,
  name: 'Reg. Codes',
  to: '/auth/getcodes/',
   icon: <CIcon icon={cilNotes} customClassName="nav-icon" />
},
  {
  component: CNavItem,
  name: 'Change Password',
  to: '/change-password',
   icon: <CIcon icon={cilUser} customClassName="nav-icon" />
},
 {
  component: CNavItem,
  name: 'Users',
  to: '/users/list',
   icon: <CIcon icon={cilUser} customClassName="nav-icon" />
},
{
component: CNavItem,
  name: 'Profile Pix',
  to: '/passport-change/auth/file/1',
   icon: <CIcon icon={cibPicartoTv} customClassName="nav-icon" />
},

{
component: CNavItem, 
 name : 'Roles',
  to: '/role/list',
   icon: <CIcon icon={cilRouter} customClassName="nav-icon" />
},
{
component: CNavItem, 
 name : 'Coy Information',
  to: '/coy-information/',
   icon: <CIcon icon={cilCog} customClassName="nav-icon" />
}

    ]
   }
 //================
]

export default _nav
