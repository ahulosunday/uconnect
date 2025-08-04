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
import { Dropdown } from 'rsuite';
import {
  CBadge,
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
import { Badge, Chip, Radio } from '@mui/material';
import { BsPassport, BsPerson, BsPersonArmsUp, BsPersonExclamation, BsPersonRolodex, BsViewList } from 'react-icons/bs';

import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { FiMoreHorizontal } from 'react-icons/fi';
import { Badge as BaseBadge, badgeClasses } from '@mui/base/Badge';

const PatientView = () =>{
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

    //=================
      const handleAction = (e) => {
        const actionType = e.target.value
        if(actionType === null || actionType === undefined || actionType ===''){
          return false;
        }else{
          const action = actionType.split('-');
           const id = action[1];
           const type = action[0];
           if(type === 'Option'){
            return false;
           }else{
            switch(type){
              case 'View':
                navigate('/basic-edit/info/', {state: id})
                break;
              case 'Visit': // <option value={`Visit-${item.id}`} >Visits</option>
                navigate('/visits/0', {state:{id: id, type: 'patient'}});break;
              case 'Deseased':
                deceased(id)
              break;
              case 'Edit':
                 navigate('/basic-info-edit/', {state: id})
              break;

            }
           }
        }
    
    
  };
 
//=====================
    

useEffect(()=>{
const loadItem = async e =>{
 try{ 
  setLoading(true)
       await app.get(`/filter/${startIndex}/${per_page}/${inputs.fullname}/0/1/2/3/4/5/6/8/`)
       .then(res=>{
        setPatient(res.data.res)
        setData(res.data)
        setLoading(false)
       })
       .catch(err=>{
        setLoading(false)
        //showToastMessage('Unable to load data, reasons:'+err, 'error')
       })
       
    }catch(err){
      setLoading(false)
         //showToastMessage('Unable to load data, reason:'+ err, 'error')
        }
        
    }
   
         loadItem() 
         //===============================
if(!(permissions.indexOf("VIEW_PATIENT") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate, inputs])
  //=====================================

   const handleChanges = async (e, value) => {
    setPage(value);
   try{ 
  setLoading(true)
       await app.get(`/filter/${page}/${per_page}/${inputs.fullname}/0/1/2/3/4/5/6/8/`)
       .then(res=>{

        setPatient(res.data.res)
        setData(res.data)
        setLoading(false)
       })
       .catch(err=>{
        setLoading(false)
        //showToastMessage('Unable to load data, reasons:'+err, 'error')
       })
       
    }catch(err){
      setLoading(false)
        // showToastMessage('Unable to load data, reason:'+ err, 'error')
        }

 }

 const handleChangesLoadPatient = e =>{
  navigate('/patients/go/1')
 }
  const handleChangesLoadPatientOPD = e =>{
  navigate('/OpdTabs/')
 }


  const handleChange = e =>{
    setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    
  }

const deceased = async (value, e)=>{
  var i = confirm('You are about to change the status of the person to decease, its that ok?')
  if(i){
  await app.put('/deceased/',{id: value}).then(res=>{
    showToastMessage('We are sorry for urgly experence', 'success')
  })
 window.location.reload();
}
}

    return (
      <CCard>
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12"  style={{fontFamily:'cursive'}}>
         <CCardHeader>
            <strong >LISTS OF PATIENTS</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              This page display list of patients
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by Patient firstname or phone or hospital Id' name='fullname' className='form-control' type="text" onChange={handleChange} />
      </CInputGroup>
            <DocsExample add="PATIENT LIST">
          
            { (permissions.indexOf("ADD_PATIENT")) > -1? 
        <Button variant="outlined" onClick={handleChangesLoadPatient}>Add Patient</Button>: ''}{'  '}
            {/* (permissions.indexOf("ADD_PATIENT")) > -1? 
        <Button variant="outlined" onClick={handleChangesLoadPatientOPD}>Add OPD</Button>: '' */}
  
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
        
       <CTableHead>
       <CTableRow> 
       
       <CTableHeaderCell>HOSPITALCODE</CTableHeaderCell>
       
       <CTableHeaderCell>FIRSTNAME</CTableHeaderCell>
       <CTableHeaderCell>MIDDLENAME</CTableHeaderCell>
	   <CTableHeaderCell>LASTNAME</CTableHeaderCell>
	   <CTableHeaderCell>MOBILE</CTableHeaderCell>
	   <CTableHeaderCell>GENDER</CTableHeaderCell>
     
        <CTableHeaderCell>RELIGION</CTableHeaderCell>
        <CTableHeaderCell>ON_INSURANCE</CTableHeaderCell>
	   <CTableHeaderCell>MARITAL STATUS</CTableHeaderCell>
      
       <CTableHeaderCell></CTableHeaderCell>
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        patient.map((item)=>(

            <CTableRow key={item.id}>
            <CTableDataCell>
              {item.hospital_id}
              {/*<Link to={'/visits/0'} state={{id: item.id, type: 'patient'}}>{item.hospital_id}</Link>
            */}</CTableDataCell>

       <CTableDataCell>{item.firstname}</CTableDataCell>
       <CTableDataCell>{item.middlename}</CTableDataCell>
       <CTableDataCell>{item.lastname}</CTableDataCell>
	   <CTableDataCell>{item.phone}</CTableDataCell>
       <CTableDataCell>{item.gender}</CTableDataCell>
     
         <CTableDataCell>{item.religion}</CTableDataCell>
          <CTableDataCell>{item.has_insurance===1?  <Badge color='green' badgeContent={<BsPerson color='green'  />}><Chip label={'YES'} size='small'></Chip></Badge>:'No'}</CTableDataCell>
         <CTableDataCell>{item.marital_status}</CTableDataCell>
         
      {/*(item.gender === 'Female') ?
     <Link to={'/patient/details/antenatal/add'} state={{id: item.id}}><Chip size='small' label='Ante-natal'  color='secondary'/></Link>:''*/}
      
     
     <CTableDataCell>
     <CFormSelect onChange={(e) => handleAction(e)}  size="sm" className="mb-3" aria-label="Small select example" color='warning'>
        <option>Option</option>
        {item.patient_status === 'Deceased'? '': <>
      
       <option value={`View-${item.id}`} >Edit Profile</option>
       
       {item.has_insurance === 0 ? '':
       <option value={`Edit-${item.id}`} >Edit Insurance</option>
        }
        </> }
       
       {item.patient_status === 'Deceased'? '':
       <option value={`Deseased-${item.id}`} >Deceased</option>
       }
      
      </CFormSelect>
          </CTableDataCell>
       
             </CTableRow>
            ))}
       

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChanges} variant="outlined" shape="rounded"  color="secondary" /><p>Total Count: {data.totalItems}</p>
    </Stack>
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
    <CCardFooter></CCardFooter>
      </CCard>  
        
       
       
    )
}

export default PatientView