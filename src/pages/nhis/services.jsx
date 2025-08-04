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
import ImageUl from '../../components/staticImage';
import moment from 'moment';
import { Chip } from '@mui/material';
import Back from '../../components/back';
import { AiFillCheckCircle } from 'react-icons/ai';

 const NhisPage = () =>{
  const [service, setService] = useState([])
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState([])
         const [visit, setVisit] = React.useState([]);
          const [open , setOpen] = useState(false)
       const [regions, setRegion] = useState([])
       const [patient, setPatient] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [value, setValue] = useState([])
      const [insurance, setInsurance] = useState([])
      const [ovalues, setOvalues] = useState('')
      const [amount, setAmount] = useState(0)
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
      const [inputs, setInputs] = useState({

      })


      useEffect(()=>{
      if(state ===null){
        navigate('/')
      }
      
      const view = async e =>{
        try{
        await app.get(`/view/service/${state?.id}`).then(res=>{
            setService(res.data)  
     
        })
        }catch(err){
            showToastMessage(err, 'error')
        }
      }
     
      view()

      },[state, inputs])
     
  const services = async(value, e )=>{
      try{
      await app.put('/prescr/service', {id: value}).then(res=>{
        showToastMessage('Patient is cleased ...', 'success')
        setInputs(1)
      })
    }catch(err){
        showToastMessage(err, 'error')
    }
 

  }


        return(
            <CCard>
                <ImageUl id={state?.id} />
        
                <CCardBody>
            
                    <DocsExample add='Service'>
                     <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                        <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell></CTableHeaderCell>
                            <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                        <CTableHeaderCell>Patient_name</CTableHeaderCell>
                            <CTableHeaderCell>Service_Name</CTableHeaderCell>
                            <CTableHeaderCell>Service_type</CTableHeaderCell>
                            <CTableHeaderCell>Price</CTableHeaderCell>
                           <CTableHeaderCell>Quantity</CTableHeaderCell>
                            <CTableHeaderCell>Date_Requested</CTableHeaderCell>
                            <CTableHeaderCell>Payment_Status</CTableHeaderCell>
                            <CTableHeaderCell>Billing_Status</CTableHeaderCell>
                            <CTableHeaderCell>Source</CTableHeaderCell>
                            <CTableHeaderCell>Service_Group</CTableHeaderCell>
                            <CTableHeaderCell>Permittedby</CTableHeaderCell>
                            <CTableHeaderCell>CreatedBy</CTableHeaderCell>
                            <CTableHeaderCell>Date_Created</CTableHeaderCell>
                            <CTableHeaderCell>Date_Updated</CTableHeaderCell>
                        </CTableRow>
                        </CTableHead>
                        <CTableBody>
                            { service.length===0? '': service.map((item)=>(
                            <CTableRow>
                                <CTableDataCell>
                                    {item.payment_status ==='Pending'? <Button style={{cursor:'pointer'}} onClick={(e)=>{services(item.id)}} >Cleared</Button>
                                    :''}
                                    </CTableDataCell>
                                    <CTableDataCell>{state?.hospital_id}</CTableDataCell>
                                <CTableDataCell>{item.patient?.complete_name}</CTableDataCell>
                                <CTableDataCell>{item.service?.name}</CTableDataCell>
                                <CTableDataCell>{item.service_type}</CTableDataCell>
                                <CTableDataCell>{formatCurreny.format(item.price)}</CTableDataCell>
                                <CTableDataCell>{item.quantity}</CTableDataCell>
                                <CTableDataCell>{moment(item.date_requested).format('lll')}</CTableDataCell>
                                <CTableDataCell color={item.payment_status === 'Pending'? 'warning':'primary'}>{item.payment_status }</CTableDataCell>
                                <CTableDataCell>{item.billing_status}</CTableDataCell>
                                <CTableDataCell>{item.source}</CTableDataCell>
                                <CTableDataCell>{item.service_group}</CTableDataCell>
                                <CTableDataCell>{item.permittedby}</CTableDataCell>
                                <CTableDataCell>{item.user?.email}</CTableDataCell>
                                <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                                <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                            </CTableRow>
                            ))}
                        </CTableBody>
                     </CTable>
                    </DocsExample>
                </CCardBody>
                <CCardFooter><Back /></CCardFooter>
            </CCard>
        )
     }
     export default NhisPage;