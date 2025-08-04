import React, { useContext } from 'react'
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

import img1 from '../widgets/img/opd-min.png' 
import img2 from '../widgets/img/nusing-notes-min.png'
import img3 from '../widgets/img/telemedicine-min.png' 
import img4 from '../widgets/img/bed-status-min.png'
import img5 from '../widgets/img/nusing-notes-min.png'
import img6 from '../widgets/img/inventory-min.png'
import img7 from '../widgets/img/reports-min.png'
import img8 from '../widgets/img/file-manager-min.png'
import img9 from '../widgets/img/appointment-min.png'
import img10 from '../widgets/img/cloud-db-min.png'
import img11 from '../widgets/img/nusing-notes-min.png'
import NhisDialog from '../../pages/nhis/NhisDialog'
import PharmacyDialog from '../../pages/pharmacy_store/pharmacyDialog'
import { AuthContext } from '../../context/authContext'
import LabDialog from '../../pages/laboratory/labDialog'
import DoctorDialog from '../../pages/doctor/doctorDialog'
import NurseDialog from '../../pages/nursing/nurseDialog'
import AntenatalDialogs from '../../pages/hospital-users/antenatalDialog'
import GOPDDialogs from '../../pages/gopd/GOPDDialog'
import { AiFillBank, AiFillStar, AiTwotoneUsb } from 'react-icons/ai'
import { BsFillFileEarmarkArrowUpFill } from 'react-icons/bs'
import MedDialogs from '../../pages/medical_records/medDialog'
import SurgeryDialog from '../../pages/surgery/surgeryDialog'
import ImageDialog from '../../pages/imaging/imageDialog'
import ImmuneDialog from '../../pages/immunization/immuneDialog'
import VisitDialog from '../../pages/visits/visitDialog'




const DashbordDropdown = () => {
  const {currentUser, permissions } = useContext(AuthContext);

  return (
	<>
   <CRow>
   {(currentUser?.department === 'Medical Records' || (currentUser?.department) === 'admin') &&

<CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img1} style={{width:'60px'}} />
              <center><strong >PATIENTS</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><Link to={'/patient/'}>Patients</Link></CDropdownItem>
                 {/*<CDropdownItem><Link to={'/staff/'}>Staff</Link></CDropdownItem>
               <CDropdownItem><Link to={'/out-patient/'}>Outpatient</Link></CDropdownItem>*/}
                
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}
   {(currentUser?.department === 'Nurse' || (currentUser?.department) === 'admin') &&

<CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img6} style={{width:'60px'}} />
              <center><strong >VISITS</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              
                <CDropdownItem><VisitDialog type={'Visits'} /></CDropdownItem>
                
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}
      {(currentUser?.department === 'Cardiologist' || currentUser?.department === 'General Practitioner' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img3}style={{width:'60px'}} />
              <center><strong >OPERATIONS</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><DoctorDialog type={'Operations'} /></CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}
   {(currentUser?.department === 'Medical Records' || (currentUser?.department) === 'admin') &&

<CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img1} style={{width:'60px'}} />
              <center><strong >STAFF MGT</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              
                <CDropdownItem><Link to={'/staff/'}>Staff</Link></CDropdownItem>
                {/*<CDropdownItem><Link to={'/out-patient/'}>Outpatient</Link></CDropdownItem>*/}
                
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}

{(currentUser?.department === 'Medical Records' || (currentUser?.department) === 'admin') &&

<CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img8} style={{width:'60px'}} />
              <center><strong >THEATHER</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><SurgeryDialog type={'Theather'} /></CDropdownItem>
                
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}

   {(currentUser?.department === 'Nurse' || (currentUser?.department) === 'admin') &&

<CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img4} style={{width:'60px'}} />
              <center><strong >ANTE-NATAL</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><AntenatalDialogs type='ANTE_NATAL' /></CDropdownItem>
                
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}

   {(currentUser?.department === 'Nurse' || (currentUser?.department) === 'admin') &&

<CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img7} style={{width:'60px'}} />
              <center><strong >IMMUNIZATION</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><ImmuneDialog type='Immunization' /></CDropdownItem>
                
              </CDropdownMenu>
            </CDropdown>
          }
         
        />
      </CCol>
}

      {(currentUser?.department === 'Nurse' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img4} style={{width:'60px'}} />
              <center><strong >ADMISSION</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><NurseDialog type={'Admission'} /></CDropdownItem> 
            
               
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
}

      {(currentUser?.department === 'Pharmacy Store' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img6} style={{width:'60px'}} />
              <center><strong >INVENTORY</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><Link to={'/invitem/'}>Inventory Item</Link></CDropdownItem>
              <CDropdownItem><Link to={'/inventory/'}>Inventory</Link></CDropdownItem>
              <CDropdownItem><Link to={'/bed/'}>Bed</Link></CDropdownItem>
              <CDropdownItem><Link to={'/bedward/'}>Ward</Link></CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          }
          
        />
      </CCol>
}
      {(currentUser?.department === 'Pharmacy' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img2} style={{width:'60px'}} />
              <center><strong >PHARMACY</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><PharmacyDialog type={'Dispense'} /></CDropdownItem>
              <CDropdownItem><Link to={'/pharmacy/'}>Pharmacy Store</Link></CDropdownItem>
              <CDropdownItem><Link to={'/route/admin/'}>Route of administration</Link></CDropdownItem>
              <CDropdownItem><Link to={'/vendor/'}>Vendors</Link></CDropdownItem>
              </CDropdownMenu>
             
              
            </CDropdown>
          }
          
        />
      </CCol>
}
{(currentUser?.department === 'Finance Officer' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img1} style={{width:'60px'}} />
              <center><strong >PAYROLL MGT</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              
            </CDropdown>
          }
          
        />
      </CCol>
}
 
  {(currentUser?.department === 'NHIS' || (currentUser?.department) === 'admin') &&  
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
          <div style={{alignContent:'center', alignItems:'center'}}>
              <center>
              <p style={{marginBottom: '0px'}}>
              <img src={img8} style={{width:'50px'}} />
            <center><strong>INSURANCE SETTINGS</strong></center></p>
            </center>
            </div>
          
          }
         
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><Link to={'/hmoplan/'}>HMOs Plan</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/hmo'}>HMOs</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/gifshipPackage'}>Sub-Type</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/gifship-list'}>Insurance Type</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/insurance'}>Insurance</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/hospitals'}>PHC</Link></CDropdownItem> 
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
}
{((currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          
          value={
            <div style={{alignContent:'center', alignItems:'center'}}>
            <center>
            <p style={{marginBottom: '0px'}}>
            <img src={img9} style={{width:'50px'}} />
          <center><strong>LOCATION SETTINGS</strong></center></p>
          </center>
          </div>
          }
        
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><Link to={'/country'}>Countries</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/region'}>Regions</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/state'}>States</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/lga'}>LGAs</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/ward'}>Wards</Link></CDropdownItem> 
               
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
}
{(currentUser?.department === 'Finance Officer' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img10} style={{width:'50px'}} />
              <center><strong>ACCOUNT</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              
              <CDropdownItem><Link to={'/dashboard/1/'}>Payments</Link></CDropdownItem>
              <CDropdownItem><Link to={'/chart/of/account/'}>Chart of Account</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/bank/'}>Banks</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/account/'}>Account List</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/mappings/view/all'}>Mapped Itens</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/account/type/'}>Account Type</Link></CDropdownItem> 
               
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
}
{(currentUser?.department === 'NHIS' || (currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img1} style={{width:'50px'}} />
              <center><strong>NHIS</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><NhisDialog type ={'NHIS'} /></CDropdownItem> 
               
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
}
{((currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img11} style={{width:'50px'}} />
              <center><strong>PROGRAMS</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><Link to={'/drug/mappings/'}>Drugs</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/investigation/mappings'}>Investigation</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/service/mappings/'}>Services</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/test/mappings/'}>Tests</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/dosage/'}>Package Type</Link></CDropdownItem>
              <CDropdownItem><Link to={'/measurement/'}>Measurement</Link></CDropdownItem>
             
            

            </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
}
{((currentUser?.department) === 'admin') &&
      <CCol sm={6} lg={3}>
        <CWidgetStatsA
          className="mb-4"
          value={
          
            <div style={{alignContent:'center', alignItems:'center'}}>
                <center>
                <p style={{marginBottom: '0px'}}>
                <img src={img1} style={{width:'50px'}} />
              <center><strong >USERS</strong></center></p>
              </center>
              </div>
            
            }
          action={
            <CDropdown alignment="end">
              <CDropdownToggle color="transparent" caret={true} className="p-0">
                <CIcon icon={cilOptions} className="text-high-emphasis-inverse" />
              </CDropdownToggle>
              <CDropdownMenu>
              <CDropdownItem><Link to={'/users/list'}>Users</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/passport-change/auth/file/1'}>Profile Picture</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/role/list'}>Roles</Link></CDropdownItem> 
              <CDropdownItem><Link to={'/coy-information/'}>Company Information</Link></CDropdownItem> 
               
              </CDropdownMenu>
            </CDropdown>
          }
         
        
        />
      </CCol>
  }  
    </CRow>
	</>
  )
}

export default DashbordDropdown
