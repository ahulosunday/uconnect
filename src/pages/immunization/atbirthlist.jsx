import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { formatCurreny } from '../../components/formatCurrency';
import SendIcon from '@mui/icons-material/Send';
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CFormCheck,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import ImageUl from '../../components/staticImage';
import moment from 'moment';
import { Chip } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

const AtBirth = () =>{
 const [value, setValue] = useState([])
          const [loading, setLoading] = useState(false);
              const [canAdd, setCanAdd] = useState(true)
                const [visit, setVisit] = React.useState([]);
                
                 const [data, setData] = useState([])
                 const [patient_type, setPatient_type] = useState('Cash')
                const [service_id, setservice_id]=useState([])
                const [getOne, setGetOne] = useState([])
              const [country, setcountry] = useState([])
              const [lga, setLga] = useState([])
              const [dataHmo, setDataHmo] = useState([])
              const [patient_prescription_id, setpatient_prescription_id] =useState(null)
              const [patient, setPatient] = useState([])
               const state  = useLocation().state
              const {currentUser, permissions } = useContext(AuthContext);
              const navigate = useNavigate()
            const [inputs, setInputs] = useState({
             
                   })
            const [at_birth, setAt_birth] = useState({

                   })
            const [other_children, setOther_children ] = useState({

            })
            
    useEffect(()=>{
    if(state ===null){
        navigate('/')
    }
    if(state?.status === 'Ended'){
        setCanAdd(false)
    }
     const loadPatient = async e =>{
                    try{
                     await app.get(`/patient/${state?.id}`).then(async res=>{
                        setPatient(res.data)
                        if(res.data.has_insurance !== 0){
                            await app.get(`/patient-insurance/1/${state?.id}`).then(resp=>{
                             setpatient_prescription_id(resp.data.id)
                             setPatient_type(resp.data.hmo.name)
                            })
                        }
                        
                     })
                    }catch(err){
                        showToastMessage(err, 'error')
                    }
                   }
                    loadPatient();
    const viewlist = async e =>{
        try{
        await app.get(`/immunization/${state?.id}`).then(async res=>{
            setValue(res.data)
            
            await app.get(`/imm/viewOneByPatient/${state?.id}`).then(resp=>{
            setVisit(resp.data)
            })
            setData(res.data[0].other_children)
            setGetOne(res.data[0])
            if((res.data).length === 1){
            setCanAdd(false)
            }
        })
        }catch(err){
            showToastMessage(err, 'error')
        }
    }
    viewlist()
    }, [])

const goback = ()=>{
    history.back();
}
    return(
        <CCard>
             <ImageUl id={state?.id} />
             <CCardHeader> 
                 <Link to={'/prescription/'} state={{id: patient.id, type: patient.patient_type, name: patient.complete_name, hospital_id: patient.hospital_id, age: patient.date_of_birth, visit_id: state?.visit_id, status: state?.status, has_insurance: patient?.has_insurance , patient_insurance_id: patient_prescription_id, patientGroup: 'Immunization', ante_natal_id: null, surgery_id: null, immunization_id: getOne?.id  }}><Chip label='Prescription' ></Chip></Link>
                <Link to={`/immunization/${canAdd}`} state={state}><Chip label='New Immunization' ></Chip></Link>

             <Link to={`/at6weeks/`} state={state}><Chip label='At 6weeks' ></Chip></Link> 
             
             <Link to={`/at10weeks/`} state={state}><Chip label='At 10weeks' ></Chip></Link>

             <Link to={'/at14weeks/'} state={state}><Chip label='At 14weeks' ></Chip></Link>

             <Link to={'/at6months/'} state={state}><Chip label='At 6months' ></Chip></Link>

             <Link to={'/at9months/'} state={state}><Chip label='At 9months' ></Chip></Link>

             <Link to={'/at1year/'} state={state}><Chip label='At 1year' ></Chip></Link>

             <Link to={'/at15months/'} state={state}><Chip label='At 1.5years' ></Chip></Link>

             <Link to={'/at2years/'} state={state}><Chip label='At 2years' ></Chip></Link>
              <Link to={'/close/'} state={state}><Chip label='Complete/discontinue' ></Chip></Link>
             
             </CCardHeader>
            <CCardBody>
               <DocsExample add='List'>
                <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
                    <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                        <CTableHeaderCell>Immunization_ID</CTableHeaderCell>
                        <CTableHeaderCell>Father_Name</CTableHeaderCell>
                        <CTableHeaderCell>mother_name</CTableHeaderCell>
                        <CTableHeaderCell>Place_of_birth</CTableHeaderCell>
                        <CTableHeaderCell>Date_registered</CTableHeaderCell>
                        <CTableHeaderCell>Is_wt_less_than_2.5kg</CTableHeaderCell>
                        <CTableHeaderCell>Is_baby_twin</CTableHeaderCell>
                        <CTableHeaderCell>Is_baby_bottle_fed</CTableHeaderCell>
                        <CTableHeaderCell>Does_family_need_support</CTableHeaderCell>
                        <CTableHeaderCell>Are_siblings_under_weight</CTableHeaderCell>
                        <CTableHeaderCell>Need_extra_care</CTableHeaderCell>
                        <CTableHeaderCell>Reason_for_extra_care</CTableHeaderCell>
                        <CTableHeaderCell>status</CTableHeaderCell>
                        <CTableHeaderCell>Date_Created</CTableHeaderCell>
                        <CTableHeaderCell>Last_Updated </CTableHeaderCell>
                    </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {value.length ===0?'': value.map((item)=>(
                        <CTableRow>
                            <CTableDataCell>{item?.patient?.hospital_id}</CTableDataCell>
                            <CTableDataCell>{item?.immunization_number}</CTableDataCell>
                            <CTableDataCell>{item?.father_name}</CTableDataCell>
                            <CTableDataCell>{item?.mother_name}</CTableDataCell>
                            <CTableDataCell>{item?.place_of_birth}</CTableDataCell>
                            <CTableDataCell>{moment(item?.date_registered).format('ll')}</CTableDataCell>
                            <CTableDataCell>{item?.is_wt_less_than_2_5kg ===0? 'No':'Yes'}</CTableDataCell>
                            <CTableDataCell>{item?.is_baby_twin ===0? 'No':'Yes'}</CTableDataCell>
                            <CTableDataCell>{item?.is_baby_bottle_fed===0?'No':'Yes'}</CTableDataCell>
                            <CTableDataCell>{item?.does_family_need_support ===0? 'No': 'Yes'}</CTableDataCell>
                            <CTableDataCell>{item?.are_siblings_under_weight ===0? 'No':'Yes'}</CTableDataCell>
                            <CTableDataCell>{item?.need_extra_care ===0?'No':'Yes'}</CTableDataCell>
                            <CTableDataCell>{item?.reason_for_extra_care}</CTableDataCell>
                            <CTableDataCell>{item?.status}</CTableDataCell>
                            <CTableDataCell>{moment(item?.createdAt).format('lll')}</CTableDataCell>
                             <CTableDataCell>{moment(item?.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                    
                </CTable>
                  
               </DocsExample>
{visit?.at_birth === null || visit === null? '':
             <DocsExample add= 'At birth'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_birth?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_birth?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_birth?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_birth?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.other_children === null || visit === null? '':
             <DocsExample add='Other Children'>
              <CRow>
                        <CCol xl={6}>
                            <label>Sex</label>
                            <CFormInput value={data?.sex} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Born on which year</label>
                            <CFormInput value={data?.year} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>State_of_health</label>
                            <CFormInput value={data?.state_of_health} />
                        </CCol>
                        <CCol xl={6}>
                            <label>country</label>
                            <CFormInput value={data?.country} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                        <label>Attended By</label>
                        <CFormInput value={getOne?.user?.email} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Date Created</label>
                            <CFormInput value={moment(getOne?.createdAt).format('lll')} />
                        </CCol>
                    </CRow>
             </DocsExample>
}
{visit?.at_six_weeks === null || visit === null? '':
              <DocsExample add= 'At 6weeks'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_six_weeks?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_six_weeks?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_six_weeks?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_six_weeks?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_ten_weeks ===null || visit === null? '':
              <DocsExample add= 'At 10weeks'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_ten_weeks?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_ten_weeks?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_ten_weeks?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_ten_weeks?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_fourteen_weeks ===null || visit === null? '':
            <DocsExample add= 'At 14 weeks'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_fourteen_weeks?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_fourteen_weeks?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_fourteen_weeks?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_fourteen_weeks?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_six_months ===null || visit === null? '':
            <DocsExample add= 'At 6months'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_six_months?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_six_months?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_six_months?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_six_months?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_nine_months ===null || visit === null? '':
            <DocsExample add= 'At 9months'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_nine_months?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_nine_months?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_nine_months?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_nine_months?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_one_year ===null || visit === null? '':
              <DocsExample add= 'At 1year'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_one_year?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_one_year?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_one_year?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_one_year?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_fifteen_months ===null || visit === null? '':
            <DocsExample add= 'At 1.5 years'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_fifteen_months?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_fifteen_months?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_fifteen_months?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_fifteen_months?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.at_two_years ===null || visit === null? '':
                <DocsExample add= 'At 2 years'>
                <CRow>
                        <CCol xl={6}>
                            <label>Weight</label>
                        
                               <CFormInput value={visit?.at_two_years?.staff?.weight} />
                            
                        </CCol>
                        <CCol xl={6}>
                            <label>Medication</label>
                         <CFormInput value={visit?.at_two_years?.staff?.medications} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Attended Staff</label>
                            <CFormInput value={visit?.at_two_years?.staff?.fullname} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.at_two_years?.staff?.createdAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
{visit?.status ==='ONGOING' || visit === null? '':
                <DocsExample add= {visit?.status}>
                
                    <CRow>
                        <CCol xl={6}>
                            <label>Action</label>
                            <CFormInput value={visit?.status} />
                        </CCol>
                        <CCol xl={6}>
                            <label>Created_Date</label>
                            <CFormInput value={moment(visit?.updatedAt).format('ll')} />
                        </CCol>
                    </CRow>
                    
             </DocsExample>
}
            </CCardBody>
<CCardFooter>
<Chip label='Back' onClick={goback}></Chip></CCardFooter>
        </CCard>
    )
}
export default AtBirth