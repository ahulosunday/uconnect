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
import moment from 'moment';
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

const ViewDetailsTrans = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
		const [dataEwallet, setDataEwallet] = useState([]);
		const [dataRefund, setDataRefund] = useState([]);
        const [loading, setLoading] = useState(true)
        const [ewallet, setEwallet] = useState([])
		const states = useLocation().state?.split('&')
		const batch_no = states? states[1]: 0
		const state = states? states[0]: 0
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   var total = 0
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_REPORTS") > -1) || state === null ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("VIEW_REPORTS") > -1){
      setcanAdd(false) 
    }
    }
    load()

	const loadPayment = async()=>{
    try{
		setLoading(true)
		if(state === 'payment'){
		await app.get(`/payment/receipt/details/1/${batch_no}`).then(res=>{
		  setData(res.data)
		  setLoading(false)
		}).catch(err=>{
	  
		})
	}
	else if(state === 'ewallets'){
await app.get(`/ewallet/${batch_no}`).then(res=>{
	setDataEwallet(res.data)
	setLoading(false)
}).catch(err=>{
	
})
	}
	else if(state === 'refund'){
    await app.get(`/refund/refund/batch/${batch_no}/1/3`).then(res=>{
     setDataRefund(res.data)
     setLoading(false)
    }).catch(err=>{
      
    })
		
	}}
  catch(errs){

  }
	   }
	  
	   loadPayment()

  }, [currentUser, permissions, navigate, state])
  const print =()=>{
    try {const printContents = document.getElementById('printableDiv').innerHTML
     const originalContents = document.body.innerHTML;
     document.body.innerHTML = printContents;
     window.print();
     document.body.innerHTML = originalContents}
     catch(err){
       return null
     }
   }
    return (
           <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>DETAILS OF TRANSACTION</strong>
          </CCardHeader>
          <CCardBody>
          <div id='printableDiv'>
            <DocsExample href="refund/add" add="Transaction History" showAdd={canAdd}></DocsExample>
            
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       <CTableHead>
       <CTableRow >
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>PATIENT NAME</CTableHeaderCell>
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
	   <CTableHeaderCell>QTY</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
       <CTableHeaderCell>CREATED_BY</CTableHeaderCell>
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        data.length===0? '': data.map((item, index)=>{
          total = total+ item.amount
		 return (
            <CTableRow key={index}>
       <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
	   <CTableDataCell>{item.name}</CTableDataCell>
        <CTableDataCell>{item.service_name}</CTableDataCell>
		<CTableDataCell>{item.qty}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
       
		<CTableDataCell>{item.createdBy}</CTableDataCell>
       </CTableRow>
            )
		 })
           
        }
       <>
        {
          dataEwallet.length === 0? '': <>
         
            <CTableRow>
       <CTableDataCell>{dataEwallet.createdAt}</CTableDataCell>
       <CTableDataCell>{dataEwallet.patient.firstname + ' ' + dataEwallet.patient.lastname}</CTableDataCell>
        <CTableDataCell>{dataEwallet.narration}</CTableDataCell>
        <CTableDataCell>{1}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(dataEwallet.amt)}</CTableDataCell>
       	<CTableDataCell>{dataEwallet.user.username}</CTableDataCell>
       </CTableRow>
       </>
        }

        </>
        <>
        {
          
          dataRefund.length === 0? '': 
          dataRefund.map((item, index)=>{
            total = total+ item.amount
       return (
           <CTableRow>
      <CTableDataCell>{item.createdAt}</CTableDataCell>
      <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{item.narration}</CTableDataCell>
       <CTableDataCell>{item.qty}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
        <CTableDataCell>{item.user.username}</CTableDataCell>
      </CTableRow>
       )})
       }
        </>
		<CTableDataCell colSpan={4}></CTableDataCell>
		<CTableDataCell ><b>{formatCurreny.format(dataEwallet.length ===0? total : dataEwallet.amt  )}</b></CTableDataCell>
		<CTableDataCell></CTableDataCell>
      </CTableBody>
       </CTable>

       </div>
      </CCardBody>
      </CCard>
      <Link onClick={print}>Print</Link>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default ViewDetailsTrans;