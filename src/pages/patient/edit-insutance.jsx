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
import SaveIcon from '@mui/icons-material/Save';

const EditInsurance = ()=>{
     const [patient, setPatient] = useState([]);
           const [page, setPage] = React.useState(1);
           const [data, setData] = useState([]);
           const [arrData, setArrData] = useState([])
           const [checked, setChecked] = useState([])
           const [Insurances, setInsurances] = useState([])
           const [Gifship, setGifship] = useState([])
           const [GifshipType, setGifshipType] = useState([])
           const [GifshipPkgs, setGifshipPkgs] = useState([])
           const [Hmo, setHmo ] = useState([])
           const [plan, setplan ] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const [loading, setLoading] = useState(false)

            const [ inputs, setInputs ] = React.useState({
               staff_id: currentUser?.id, department: currentUser?.department,
               
            })
             const handleChanges = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
               }


     useEffect(()=>{
     if(!(permissions.indexOf("EDIT_PATIENT") > -1) || !currentUser){
      navigate('/')
     }

if(state === null){
    navigate('/')
}
 const patients = async e =>{
    try{
      await app.get(`/patient-insurance/1/${state}`).then(res=>{
        setInputs(res.data)
      
      })
    }catch(e){
        showToastMessage(e, 'error')
    }
 }
 patients();

   const loadInsurance = async ()=>{
       const insurance = await app.get('/insurance/').then(res=>{
         setInsurances(res.data)
       })
 
     }
     loadInsurance()
     const loadItem = async( e)  =>{
    try{ 
        const value = document.getElementById('insurance_id').value
          await app.get(`/gifship/${value}`).then(res=>{
               setGifship(res.data);
           })
            
       }catch(err){
           showToastMessage('Internal error occured ...' + err, 'error')
           }
           
       }
       
  }, [])
  const loadItem = async( e)  =>{
    try{ 
        const value = document.getElementById('insurance_id').value
          await app.get(`/gifship/${value}`).then(res=>{
               setGifship(res.data);
           })
            
       }catch(err){
           showToastMessage('Internal error occured ...' + err, 'error')
           }
           
       }
        const handleChangeGifship = async e =>{
        try{
               const itemTypeId = e.target.value 
               await app.get(`/gifshipLists/${itemTypeId}`).then(res=>{
                   setGifshipType(res.data);
               })
                }catch(err){
                showToastMessage('Internal error ...', 'error')
               }
               
           }
          const loadGifshipTypePkg =async e =>{
                try{
                    const id = e.target.value
                    const gifshipPackageIds = await app.get(`/gifshipPackageList/${id}`)
                    setGifshipPkgs(gifshipPackageIds.data);
              }catch(err){
                   showToastMessage(err, 'error')
                  }
              }
          
              const loadHmos = async e =>{
                  try{
                   
                     const insurance_id = document.getElementById('insurance_id').value
                   
                     const gifshipId = document.getElementById('gifshipId').value
                   
                     const gifshipTypeId = document.getElementById('gifshipTypeId').value
                     const gifshipPackageId = document.getElementById('gifshipPackageId').value
                 
                  await app.get(`/hmo/${insurance_id}/${gifshipId}/${gifshipTypeId}/${gifshipPackageId}`).then(res=>{
                      setHmo(res.data)
                      
                  })
                  }catch(err){
                    showToastMessage(err, 'error')
                  }
              }
                const loadPlan = async e =>{
                    try{
                      const insurance_id = document.getElementById('insurance_id').value
                      const gifshipId = document.getElementById('gifshipId').value
                      const gifshipTypeId = document.getElementById('gifshipTypeId').value
                      const gifshipPackageId = document.getElementById('gifshipPackageId').value
                   const  hmo_id = document.getElementById('hmo_id').value
                   await app.get(`/hmoplan/${insurance_id}/${gifshipId}/${gifshipTypeId}/${gifshipPackageId}/${hmo_id}`).then(res=>{
                   setplan(res.data)
                   })
                    }catch(err){
              
                    }
                  }
      const handleUpdate = async e =>{
        setLoading(true)
        try{
         await app.put('/insurance/', inputs).then(res=>{
          showToastMessage('Transaction complete ...' + res.statusText, 'success')
         })
         setLoading(false)
        }catch(err){
          setLoading(false)
          showToastMessage(err, 'error')
        }
      }
  
return(
    <CCard>
        
      <DocsExample add='Edit Insurance'>
        <CCardBody style={{backgroundColor:'white'}}>
        <CRow>
          <CCol xl={6}><CFormInput label='PatientID' value={inputs.patient?.hospital_id} /></CCol>
          <CCol xl={6}>
            <CFormInput label='Patient Name' value={inputs.patient?.firstname} />
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={6}><CFormInput 
          label='Middlename' value={inputs.patient?.middlename} /></CCol>
          <CCol xl={6}>
            <CFormInput label='Othername' value={inputs.patient?.lastname} />
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={6}>
          <CFormSelect label='Insurance Infomation' onChange={handleChanges} onFocus={loadItem} name='insurance_id' id='insurance_id' value={inputs.insurance_id}>
          {
            Insurances.map((item)=>(
              <option value={item.id}>{item.name}</option>
            ))
          }
          </CFormSelect>
          </CCol>
          <CCol xl={6}>
            <CFormSelect label='Type of Insurance' id='gifshipId' name='gifshipId' onChange={handleChanges} onFocus={handleChangeGifship} value={inputs.gifshipId}>
             {
            Gifship.map((item)=>(
              <option value={item.id}>{item.name}</option>
            ))
          }
            </CFormSelect>
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={6}>
            <CFormSelect label='SubType' name='gifshipTypeId' id='gifshipTypeId' onChange={handleChanges} onFocus={loadGifshipTypePkg} value={inputs.gifshipTypeId}>
             {
              GifshipType.map((item)=>(
                <option value={item.id}>{item.name}</option>
              ))
             }
            </CFormSelect>
          </CCol>
          <CCol xl={6}>
            <CFormSelect label='Organization' id='gifshipPackageId' name='gifshipPackageId' onChange={handleChanges} onFocus={loadHmos} value={inputs.gifshipPackageId}> 
              <option>--select--</option>
              {
                GifshipPkgs.map((item)=>(
                  <option value={item.id}>{item.name}</option>
                ))
              }
            </CFormSelect>
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={6}>
            <CFormSelect label='HMO' name='hmo_id' id='hmo_id' onFocus={loadPlan} onChange={handleChanges} value={inputs.hmo_id}>
              {Hmo.map((item)=>(
                <option value={item.id}>{item.name}</option>
              ))}
            </CFormSelect>
          </CCol>
          <CCol xl={6}>
            <CFormSelect label='plan' name='plan' onChange={handleChanges} value={inputs.plan}>
              {
                plan.map((item)=>(
                  <option value={item.id}>{item.name}</option>
                ))
              }
            </CFormSelect>
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={6}>
            <CFormInput label='HMO Number' onChange={handleChanges} name='enrollee_code' value={inputs.enrollee_code} />
          </CCol>
          <CCol xl={6}>
           
            <br></br>
            <Button
          loading = {loading}
          variant="contained"
          loadingPosition="end"
          startIcon={<SaveIcon />}
          onClick={handleUpdate}
        >
          Update
        </Button>
           
          </CCol>
        </CRow>
        </CCardBody>
      </DocsExample>
      
    </CCard>
)

}
export default EditInsurance