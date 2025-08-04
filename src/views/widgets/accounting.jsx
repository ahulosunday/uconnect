import React from 'react'
import {
  CRow,
  CCol,
  CDropdown,
  CDropdownMenu,
  CDropdownItem,
  CDropdownToggle,
  CWidgetStatsA,
} from '@coreui/react'
import { getStyle } from '@coreui/utils'
import { CChartBar, CChartLine } from '@coreui/react-chartjs'
import CIcon from '@coreui/icons-react'
import { cilArrowBottom, cilArrowTop, cilOptions } from '@coreui/icons'
import PatientDialog from '../../pages/payment/patientDialog'
import PrincipalDialog from '../../pages/payment/principalDialog'
import DependantDialog from '../../pages/payment/dependantdialog'
import AntenatalDialog from '../../pages/payment/antenatalDialog'
import { Link } from 'react-router-dom'

const DashbordDropdown = () => {
  return (


<CRow>
        
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          color="primary"
          value={
            <>
             Patients
              <span className="fs-6 fw-normal">
             
              </span>
            </>
          }
          title="Patients  related  activities"
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem><PatientDialog type={'Payment'}/></CDropdownItem>
                <CDropdownItem><PatientDialog type={'Deposit'}/></CDropdownItem>
                <CDropdownItem><PatientDialog type={'Refund'}/></CDropdownItem>
                <CDropdownItem><PatientDialog type={'Reports'}/></CDropdownItem>
                {/*<CDropdownItem><PatientDialog type={'Billings'}/></CDropdownItem>*/}
              </CDropdownMenu>
            </CDropdown>
          }
          
        />
      </CCol>
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          color="info"
          value={
            <>
              NHIS Principals
              <span className="fs-6 fw-normal">
               
              </span>
            </>
          }
          title="Principals related activities"
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><PrincipalDialog type={'Payment'}/></CDropdownItem>
                <CDropdownItem><PrincipalDialog type={'Deposit'}/></CDropdownItem>
                <CDropdownItem><PrincipalDialog type={'Refund'}/></CDropdownItem>
                <CDropdownItem><PrincipalDialog type={'Reports'}/></CDropdownItem>
                {/*<CDropdownItem><PrincipalDialog type={'Billings'}/></CDropdownItem>*/}
              </CDropdownMenu>
            </CDropdown>
          }
          
        />
      </CCol>
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          color="info"
          value={
            <>
              Dependants
              <span className="fs-6 fw-normal">
               
              </span>
            </>
          }
          title="Dependants activities"
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><DependantDialog type={'Payment'}/></CDropdownItem>
                <CDropdownItem><DependantDialog type={'Deposit'}/></CDropdownItem>
                <CDropdownItem><DependantDialog type={'Refund'}/></CDropdownItem>
                <CDropdownItem><DependantDialog type={'Reports'}/></CDropdownItem>
                {/*<CDropdownItem><DependantDialog type={'Billings'}/></CDropdownItem>*/}
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          color="primary"
          value={
            <>
            Out-Patients
              <span className="fs-6 fw-normal">
            
              </span>
            </>
          }
          title="Out-Patients activities"
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><AntenatalDialog type={'Payment'}/></CDropdownItem> 
              <CDropdownItem><AntenatalDialog type={'Reports'}/></CDropdownItem> 
            
               
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          color="primary"
          value={
            <>
             Quick Reports
              <span className="fs-6 fw-normal">
             
              </span>
            </>
          }
          title="Reports related  activities"
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem>
      <Link to={'/previous/trans/reports/'}>Previous Receipts</Link></CDropdownItem>
      <CDropdownItem><Link to={'/per-user-mop/'}>View by Mode of Payment</Link></CDropdownItem>
      <CDropdownItem><Link to={'/view/1/2'}>Self Transaction</Link></CDropdownItem>
      <CDropdownItem><Link to={'/per-user/'}>View by User</Link></CDropdownItem>
                {/*<CDropdownItem><PatientDialog type={'Billings'}/></CDropdownItem>*/}
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
         <CCol sm={6} lg={3}>
               <CWidgetStatsA
                 className="mb-4"
                 color="info"
                 value={
                   <>
                     Reporting
                     <span className="fs-6 fw-normal">
                      
                     </span>
                   </>
                 }
                 title="Accts related activities"
                 action={
                   <CDropdown alignment="end">
                     <CDropdownToggle color="transparent" caret={true} className="p-0">
                       <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
                     </CDropdownToggle>
                     <CDropdownMenu>
                     <CDropdownItem><Link to={'/view2Post/1/2'}>All transaction</Link></CDropdownItem>
                       <CDropdownItem><Link to={'/per-user-all/'}>View transaction</Link></CDropdownItem>
                       <CDropdownItem><Link to={'/trial-balance/1'}>Trial Balance</Link></CDropdownItem>
                       <CDropdownItem><Link to={'Income Statement'}>Income Statement</Link></CDropdownItem>
                       <CDropdownItem><Link to={'/journal/view/'}>General Ledger</Link></CDropdownItem>
                       <CDropdownItem><Link to={'/per-user-statement-performance/'}>Cash Flow Statement</Link></CDropdownItem>
                       <CDropdownItem><Link to={'/per-user-statement-balance-sheet/'}>Statement of fin. position</Link></CDropdownItem>
                       <CDropdownItem><Link to={'/per-user-statement-cashbook/'}>Cashbook Information</Link></CDropdownItem>
                     </CDropdownMenu>
                   </CDropdown>
                 }
                 
               />
             </CCol>
        </CRow>
  )
}
export default DashbordDropdown