import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box'
import PropTypes from 'prop-types'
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
import moment from 'moment';
const RefundedOutpatient =(props)=>{
	const [test, setTest] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
	const state = useLocation().state
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [loadingPermit, setLoadingPermit] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [values, setValues] = useState(0)
  const [counter, setCounter] = useState(0)

  useEffect(()=>{
    if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
      navigate('/')
    }
	const loadRefunded = async e =>{
        try{ 
          setLoading(true)
              await app.get(`/refund/refund/${props.refid}/1/2/3`)
              .then(res=>{
               setData(res.data)
               setLoading(false)
              })
              .catch(err=>{
               //showToastMessage('Unable to load data, reasons:'+err, 'error')
              })
              
           }catch(err){
               // showToastMessage('Unable to load data, reason:'+ err, 'error')
               }
               
           }
		   loadRefunded();
  }, [state, counter, currentUser, permissions, navigate]);
  

	return(
<>

  <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       
       <CTableHead>
       <CTableRow >
	  
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>RECEIPT NO#</CTableHeaderCell>
       <CTableHeaderCell>NARRATION</CTableHeaderCell>
	   <CTableHeaderCell>MODE OF PAYMENT</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	   <CTableHeaderCell>QTY</CTableHeaderCell>
       <CTableHeaderCell>CREATED_BY</CTableHeaderCell>
	   <CTableHeaderCell></CTableHeaderCell>
	   <CTableHeaderCell></CTableHeaderCell>
     <CTableHeaderCell></CTableHeaderCell>
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         data.length===0? '': data.map((item, index)=>{

		 return (
            <CTableRow key={index}>
           <CTableDataCell>{item.createdAt}</CTableDataCell>
	   <CTableDataCell>{item.batchno}</CTableDataCell>
        <CTableDataCell>{item.narration}</CTableDataCell>
		<CTableDataCell>{item.pmode}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
        <CTableDataCell>{item.qty}</CTableDataCell>
		<CTableDataCell>{item.user.email}</CTableDataCell>
    <CTableDataCell><Link to={`/out-patient/view/details`} state ={state + '&' + item.batchno + '&' + item.pmode} ></Link></CTableDataCell>
		<CTableDataCell><Link to={`/print-out-patient-refund/1/2`} state ={state + '&' + item.batchno + '&' + item.pmode} >Print</Link></CTableDataCell>
		<CTableDataCell><Link to={`/out-patient/print/0/details`} state ={state + '&' + item.batchno + '&' + item.pmode} ></Link></CTableDataCell>
       </CTableRow>
            )
		 })
           
        }
      </CTableBody>
       </CTable>

    </>
 
	)
}
export default RefundedOutpatient