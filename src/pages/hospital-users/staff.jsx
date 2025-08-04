import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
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
import { AiFillEdit } from 'react-icons/ai';
import { Chip } from '@mui/material';

const StaffView = () =>{
       const [patient, setPatient] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
       const [arrData, setArrData] = useState([])
       const [checked, setChecked] = useState([])
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [chartofaccount, setChartofaccount] = useState([])
	const [inputs, setInputs] = useState({
		fullname:'a'
	})

useEffect(()=>{
const loadItem = async e =>{
 try{ 
  setLoading(true)
       await app.get(`/staff/${startIndex}/${per_page}/${inputs.fullname}`)
       .then(res=>{
        setPatient(res.data.res)
        setData(res.data)
        setLoading(false)
       })
       .catch(err=>{
		setLoading(false)
        showToastMessage('Unable to load data, reasons:'+err, 'error')
       })
       
    }catch(err){
		setLoading(false)
         showToastMessage('Unable to load data, reason:'+ err, 'error')
        }
        
    }
   
         loadItem() 
         //===============================
if(!(permissions.indexOf("VIEW_STAFF") > -1)){
  navigate('/')
}

  }, [permissions, currentUser, navigate, inputs])
  //=====================================

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}


    return (
      <>
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LISTS OF STAFF</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              This page display list of staff
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" name='fullname' placeholder='Search by fullname' className='form-control' type="text" onChange={handleChange} />
      </CInputGroup>
      <br />
      <Link to={'/staff/add'}>
      <Chip size='small' style={{cursor:'pointer'}} label='Add New' ></Chip></Link>
            <DocsExample href={'patient/add/' + arrData} add="STAFF LIST">
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell></CTableHeaderCell>
       <CTableHeaderCell>FIRSTNAME</CTableHeaderCell>
       <CTableHeaderCell>LASTNAME</CTableHeaderCell>
	 	   <CTableHeaderCell>MOBILE</CTableHeaderCell>
	   <CTableHeaderCell>GENDER</CTableHeaderCell>
	   <CTableHeaderCell>DEPARTMENT</CTableHeaderCell>
     <CTableHeaderCell>USERNAME</CTableHeaderCell>
     <CTableHeaderCell>EMAIL ADDRESS</CTableHeaderCell>
	   <CTableHeaderCell>ADDRESS</CTableHeaderCell>
      
	   
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (patient.length ===0?'':patient.map((item)=>(
            <CTableRow key={item.id}>
            <CTableDataCell>
              {(permissions.indexOf("EDIT_STAFF") > -1)? <Link to={'/staff/add'} state={item.id}><AiFillEdit /></Link>: ''}</CTableDataCell>
       <CTableDataCell>{ /*(permissions.indexOf("DELETE_STAFF") > -1) ? <Link to={'/delete'} state={item.id +'&/staff&/staff/'}>{item.firstname}</Link>:*/ }{item.firstname}</CTableDataCell>
           <CTableDataCell>{item.lastname}</CTableDataCell>
	   <CTableDataCell>{item.phone}</CTableDataCell>
       <CTableDataCell>{item.gender}</CTableDataCell>
       <CTableDataCell>{item.department}</CTableDataCell>
       <CTableDataCell>{item.username}</CTableDataCell>
	   <CTableDataCell>{item.email}</CTableDataCell>
	   <CTableDataCell>{item.address}</CTableDataCell>
      
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" /><p>Total Count: {data.totalItems}</p>
      <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
    </Stack>
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
    
      </>  
        
       
       
    )
}

export default StaffView