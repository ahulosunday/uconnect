import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
//import { AuthContext } from "../../context/authContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {AuthContext} from "../../context/authContext";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import { Pagination, Stack, Table } from '@mui/material';
import { per_page, startIndex } from '../../helpers/paging_indexes';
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
import formatDate from '../../components/formatDate';
import BF from './balancebefere';
import DefaultLogo from '../../img/logo2.png'
import moment from 'moment';
const ReportByPermittedDetails = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [oneUser, setOneUser] = useState([])
		const states = useLocation().state?.split('&')
		const permittedby = states? states[0]: 0
		const sdate = states? states[1]: 0
		const edate = states? states[2]: 0
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [count, setCount] = useState(0)
   const [info, setInfo] = React.useState([])
   const [bf, setBf] = useState(0)
   var bal = 0;
  
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_STATEMENT") > -1)){
        navigate('/')
    }
    const load = e =>{
    if(permissions.indexOf("VIEW_STATEMENT") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/payment/summary/user/${permittedby}/${sdate}/${edate}/1/2/3/4/5/6`)
		.then(res =>{
		   setData(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
	getUser();

  }, [currentUser, permissions, navigate, count])

    return (
	
            <DocsExample href="refund/add" add="PERMITED TRANSACTIONS WITHIN THE SELECTED PERIOD" showAdd={canAdd}>
           <p>Date: {sdate} - {edate}</p>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
	 
       <CTableHead>
       <CTableRow >
	   <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
    <CTableHeaderCell>TYPE</CTableHeaderCell>
		<CTableHeaderCell>HOSPITAL ID</CTableHeaderCell>
		<CTableHeaderCell>PATIENT NAME</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	  
	  
         
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} /> 
       {
        
         data.length===0? '': data.map((item, index)=>{
          
          bal = bal +  parseFloat(item.amount )
		 return (
            <CTableRow key={index}>
				 <CTableDataCell>{moment(item.permitted_date).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>
	   <CTableDataCell>{item.name}</CTableDataCell>
     <CTableDataCell>{item.service_name}</CTableDataCell>
	   <CTableDataCell>{item.hospital_id}</CTableDataCell>
	   <CTableDataCell>{item.patient}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
       
       </CTableRow>
            )
		 })
        }
        <CTableRow>
		<CTableDataCell colSpan={4}></CTableDataCell>
    <CTableDataCell></CTableDataCell>
		<CTableDataCell><b>{formatCurreny.format(bal)}</b></CTableDataCell>
    
     </CTableRow> 
      </CTableBody>
       </CTable>
	   </DocsExample>
       
       
    )
}

export default ReportByPermittedDetails;