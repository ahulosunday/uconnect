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
import moment from 'moment'
import {
  CButton,
  CButtonGroup,
  CCallout,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableFoot,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import { formatCurreny } from '../../components/formatCurrency';
import { Alert, Chip, TableHead } from '@mui/material';
import CustomizedMenus from './menu';
import ImageUl from '../../components/staticImage';

/**
 * 
 

<CFormInput
        type="email"
        id="exampleFormControlInput1"
        label="Email address"
        placeholder="name@example.com"
        text="Must be 8-20 characters long."
        aria-describedby="exampleFormControlInputHelpInline"
      />
 */
const antenatal_account = ()=>{
    const loc = useLocation().state
    const patient_id = loc?.id
    const [data, setData] = useState([])
    const [inputs, setInputs] = useState([])
    const navigate = useNavigate()
    const [state, setstate] = useState ([])
    const [visit_id, setVisit_id] = useState(0)
       const {currentUser, permissions } = useContext(AuthContext);
       let { id } = useParams();

       useEffect(()=>{
        if(!(permissions.indexOf("VIEW_PATIENT") > -1) || !currentUser){
            navigate('/')
          }
        
           
            const view = async e =>{
            try{
             await app.get(`/antenatals/${patient_id}`).then(res=>{
                setData(res.data)
                 setstate(res.data.user)
                 setInputs(res.data.patient)
             }).catch(err=>{
                    showToastMessage(err, 'erroe')
             })
            }catch(err){

            }
          }
          view()
       }, [patient_id])

       const goback = () =>{
        history.back();
       }
    return(
        <>
<ImageUl id={patient_id} />
       
    <CCard>
      
        <CCardBody>
    <DocsExample>
        
       <Link to={'/patient/details/antenatal/add/1'} state={loc}>
       <Chip label={data === null? "Add New" : 'Update'} size='small' color='primary' /></Link>
    

        <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
            <TableHead>
                <CTableRow>
                    <CTableDataCell>Patient_ID</CTableDataCell>
                    <CTableDataCell>Patient_Name</CTableDataCell>
                    <CTableDataCell>Ante_natal_No</CTableDataCell>
                    <CTableDataCell>Last_Menses</CTableDataCell>
                    <CTableDataCell>Blood_Transfusion_history</CTableDataCell>
                    <CTableDataCell>Medical_history</CTableDataCell>
                    <CTableDataCell>Surgical_history</CTableDataCell>
                    <CTableDataCell>Start_date</CTableDataCell>
                    <CTableDataCell>End_date</CTableDataCell>
                    <CTableDataCell>Account_status</CTableDataCell>
                    <CTableDataCell>Estimated_concept_time</CTableDataCell>
                    <CTableDataCell>Estimated_Delivery_date</CTableDataCell>
                    <CTableDataCell>Attended_By</CTableDataCell>
                     <CTableDataCell>Created_At</CTableDataCell>
                      <CTableDataCell>Updated_At</CTableDataCell>
                </CTableRow>
            </TableHead>
            <CTableBody>
                {data === null?'':
                
                <CTableRow>
                    <CTableDataCell>
                        <Link state={{id: patient_id}} to={'/patient/details/ante/natal/add/1'}>
                        {inputs?.hospital_id}
                        </Link></CTableDataCell>
                    <CTableDataCell>{inputs?.complete_name}</CTableDataCell>
                    <CTableDataCell>{data?.antenatal_number}</CTableDataCell>
                    <CTableDataCell>{data?.last_menses_period}</CTableDataCell>
                    <CTableDataCell>{data?.blood_transfusion_history}</CTableDataCell>
                    <CTableDataCell>{data?.medical_history}</CTableDataCell>
                    <CTableDataCell>{data?.surgical_history}</CTableDataCell>
                    <CTableDataCell>{moment(data?.start_date).format('llll')}</CTableDataCell>
                    <CTableDataCell>{moment(data?.end_date).format('llll')}</CTableDataCell>
                    <CTableDataCell>{data?.account_status}</CTableDataCell>
                    <CTableDataCell>{moment(data?.estimated_concept_time).format('llll')}</CTableDataCell>
                    <CTableDataCell>{moment(data?.estimated_delivery_date).format('llll')}</CTableDataCell>
                    <CTableDataCell>{state?.surname} {state?.othername}</CTableDataCell>
                     <CTableDataCell>{moment(data.createdAt).format('lll')}</CTableDataCell>
                      <CTableDataCell>{moment(data.updatedAt).format('lll')}</CTableDataCell>
                    </CTableRow>
}
            </CTableBody>
            
        </CTable>
    </DocsExample>
        
        
        </CCardBody>
     <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
    </CCard>
    </>
    )
}

export default antenatal_account
