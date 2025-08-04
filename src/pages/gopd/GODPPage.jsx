import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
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
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import { formatCurreny } from '../../components/formatCurrency';
import { Chip } from '@mui/material';
import { BsPerson } from 'react-icons/bs';

const GOPDPage = () =>{
       const [patient, setPatient] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
       const [checked, setChecked] = useState([])
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
     const state  = useLocation().state
    const [loading, setLoading] = useState(false)
    const [chartofaccount, setChartofaccount] = useState([])
    const [inputs, setInputs] = useState({
      
    })

useEffect(()=>{

const loadItem = async e =>{
 try{ 
  setLoading(true)
       await app.get(`/sort/all/${state['id']}/`)
       .then(res=>{
        setPatient(res.data)
        setLoading(false)
       })
       .catch(err=>{
        setLoading(false)
       })
       
    }catch(err){
      setLoading(false)
        }
        
    }
   
         loadItem() 
         //===============================
if(!(permissions.indexOf("VIEW_PATIENT") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate, inputs, page])
  //=====================================

   const handleChanges = async (e, value) => {
    setPage(value);
}

 const handleChangesLoadPatient = e =>{
  navigate('/patients/go/1')
  //showToastMessage('Coming soon', 'info')
 }
  const handleChange = e =>{
    setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    
  }


    return (
      <>
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12"  style={{fontFamily:'cursive'}}>
         <CCardHeader>
            <strong >LISTS OF PATIENTS</strong>
          </CCardHeader>
          <CCardBody>
            <DocsExample add="PATIENT LIST">
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       
       <CTableHeaderCell>HOSPITALCODE</CTableHeaderCell>
       <CTableHeaderCell>FIRSTNAME</CTableHeaderCell>
       <CTableHeaderCell>MIDDLENAME</CTableHeaderCell>
       <CTableHeaderCell>LASTNAME</CTableHeaderCell>
       <CTableHeaderCell>MOBILE</CTableHeaderCell>
       <CTableHeaderCell>GENDER</CTableHeaderCell>
     <CTableHeaderCell>STATUS</CTableHeaderCell>
       <CTableHeaderCell>TYPE</CTableHeaderCell>
       <CTableHeaderCell>ADDRESS</CTableHeaderCell>
     <CTableHeaderCell colSpan={3}></CTableHeaderCell>
      <CTableDataCell></CTableDataCell>
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            patient.length ===0?'':patient.map((item)=>{
            
            return(

            <CTableRow key={item.id}>
                <CTableDataCell><Link to={'/visits/0'} state={{id: item.id, type: 'patient'}}>{item.hospital_id}</Link></CTableDataCell>
            
       <CTableDataCell>{item.firstname}</CTableDataCell>
       <CTableDataCell>{item.middlename}</CTableDataCell>
       <CTableDataCell>{item.lastname}</CTableDataCell>
       <CTableDataCell>{item.has_insurance ===1?<Link><Chip size='small' color='warning' label={item.phone} /></Link>:item.phone}</CTableDataCell>
       <CTableDataCell>{item.gender}</CTableDataCell>
       <CTableDataCell>{item.patient_status}</CTableDataCell>
         <CTableDataCell>{item.patient_type}</CTableDataCell>
         <CTableDataCell>{item.address}</CTableDataCell>
       <CTableDataCell colSpan={3}>
        {(item.gender === 'Female') ?
     <Link to={'/patient/details/antenatal/add'} state={{id: item.id}}><Chip size='small' label='Ante-natal'  color='secondary'/></Link>:''}
     </CTableDataCell>
     <CTableDataCell>
      <Link to={'/patient/details/' + item.id} state={{id: item.id}}><Chip size='small' label={<BsPerson />} /></Link>
      
     
     </CTableDataCell>
       
             </CTableRow>
            ) })
}
       

      </CTableBody>
       </CTable>
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
    
      </>  
        
       
       
    )
}

export default GOPDPage