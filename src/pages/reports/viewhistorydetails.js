import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
//import { AuthContext } from "../../context/authContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {AuthContext} from "../../context/authContext";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import { Pagination, Stack, Table } from '@mui/material';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import DataTable from 'datatables.net-dt';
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
import { formatCurreny } from '../../components/formatCurrency';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import moment from 'moment';
const ViewHistoryDetails = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [ewallet, setEwallet] = useState([])
		const states = useLocation().state?.split('&')
		const batch_no = states? states[1]: 0
		const state = states? states[0]: 0
		const transid = states? states[2]:0
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [checked, setChecked] = useState([])
   const [ inputs, setInputs ] = useState([])
   const [bank, setBank] = useState([])
   const [count, setCount] = useState(0)
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_REPORTS") > -1) || state === null ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("ADD_REPORTS") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/patient/${state}`)
		.then(res =>{
		   setUser(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
	getUser();
	const loadPayment = async()=>{
		await app.get(`/payment/receipt/details/1/${batch_no}`).then(res=>{
		  setData(res.data)
		}).catch(err=>{
	  
		})
	   }
	  
	   loadPayment()

  }, [currentUser, permissions, navigate, state, count])



    return (
           <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LIST OF TRANSACTION FOR {user.hospital_id + ' ' + user.firstname + ' ' + user.lastname}</strong>
          </CCardHeader>
          <CCardBody>

            <DocsExample href="refund/add" add="Transaction History" showAdd={canAdd}></DocsExample>
            
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       <CTableHead>
       <CTableRow >
	  
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>RECEIPT NO</CTableHeaderCell>
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
	   <CTableHeaderCell>MODE OF PAYMENT</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
       <CTableHeaderCell>CREATED_BY</CTableHeaderCell>
	  
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         data.length===0? '': data.map((item, index)=>{

		 return (
            <CTableRow key={index}>
       <CTableDataCell>{moment(item.createdAt).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>
	   <CTableDataCell>{batch_no}</CTableDataCell>
        <CTableDataCell>{item.service_name}</CTableDataCell>
		<CTableDataCell>{transid}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
       
		<CTableDataCell>{item.createdBy}</CTableDataCell>
       </CTableRow>
            )
		 })
           
        }
      </CTableBody>
       </CTable>

       
      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default ViewHistoryDetails;