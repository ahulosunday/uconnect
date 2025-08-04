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
import moment from 'moment';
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

import Paynows from './paynow';
import RefundedOutpatient from '../outpatient/refunded';
 function CustomTabPanel(props){
const { children, value,index, ...other} = props;
return(
  <div role='tabpanel'
  hidden ={value !== index}
  id={`simple-tabpanel-${index}`}
  aria-labelledby={`simple-tab-${index}`}
  {...other}>
{value === index && (<Box sx={{p:3}}>
  <Typography>{children}</Typography>
</Box>
)}
  </div>
);
 }
 CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
 };
 function allayProps(index){
  return{
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,

  };
 }
const AntenatalPayment = ()=>{
  const [antenatal, setAntenatal] = useState([]);
  const [page, setPage] = React.useState(1);
  const [data, setData] = useState([]);
  const [drug, setDrug] = useState([]);
  const [drugList, setDrugList] = useState([]);
  const [investigation, setInvestigation] = useState([]);
  const [arrData, setArrData] = useState([])
  const [checked, setChecked] = useState([])
  const [hmo, setHmo] = useState([])
  const state = useLocation().state
const {currentUser, permissions } = useContext(AuthContext);
const navigate = useNavigate()
const [loading, setLoading] = useState(false)
const [values, setValues] = useState(0)
const [sumAmount, setSumAmount] = useState(0)
const [counter, setCounter] = useState(0)
const [cartCount, setCartCount] = useState(0)
const [loadingPermit, setLoadingPermit] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [outTrans, setOutTrans] = useState([])
const handleChanges = (event, newValue) =>{
  setValues(newValue);
};
useEffect(()=>{
  if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
    navigate('/')
  }
  const loadantenatal = async e =>{
    try{ 
         await app.get(`/outpts/${state}`)
          .then(res=>{
           setAntenatal(res.data)
          })
          .catch(err=>{
          showToastMessage('Unable to load data, reasons:'+ err, 'error')
          })
          
       }catch(err){
           showToastMessage('Unable to load data, reason:'+ err, 'error')
           }
           }
       loadantenatal();
       const outLoad = async()=>{
        try{
await app.get(`/payment/getAllWithBatchnoGroupOUT/${state}/1/out/3`).then(res=>{
 setOutTrans(res.data)
}).catch(err=>{

})
        }
        catch(err){

        }
       }
       outLoad()
       const load = async()=>{ 
        try{
        await app.get(`/cart/${state}/1/outpatient`).then(res=>{
          setSumAmount(res.data[0].total_amount)
          }).catch(err=>{
        
          })
        }
        catch(err){

        }
       }
       load()
       const loadCart = async()=>{
        try{
        await app.get(`/cart/${state}/${'outpatient'}/${page}/${per_page}`)
        .then(res=>{
          setCartCount(res.data.totalItems);
        })
        .catch(err=>{

        });
      }
      catch(err){
        
      }
       } 
     loadCart();
}, [state, counter, currentUser, permissions, navigate]);


const handlePay = async()=>{
  navigate('/payoutpatient/0/out-patient',{state: state})
}
const handleDelete = async()=>{
  await app.delete(`/cart/${state}/${'outpatient'}`)
 .then(res=>{
   setCounter(Math.floor(Math.random() * 10))
   showToastMessage('Selected item(s) emptied...', 'info')
   setSumAmount(0)
 })
 }
const handleDrugs = async e=>{
  antenatal? navigate('/out-patient/drug', {state: state}): ''
}
const handleTest = async e=>{
  antenatal? navigate('/out-patient/test', {state: state}): ''
}
const handleInvestigation = async e=>{
  antenatal? navigate('/out-patient/investigation', {state: state}): ''
}
const handleService = async e=>{
  antenatal?  navigate('/out-patient/service', {state: state}): ''
}
const handleMiscellaneous = async e =>{
  try{
 antenatal? navigate('/out-patient/miscellaneous/payment/0', {state: state}): ''
  }
  catch(err){

  }
}
const handleRefund = async e =>{
  try{
 antenatal? navigate('/out-patient/refund/1', {state: state}): ''
  }
  catch(err){

  }
}
//--------------------------------------------

 
return(
<CRow >
<CCol xs={12} >
        <CCard className="mb-12">
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}><h3>{antenatal?.name}</h3></strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
            View transaction information  <h4>Pending Transaction: {formatCurreny.format(sumAmount)}</h4>
           {sumAmount === 0?'':<> 
            <Button onClick={handlePay}>Pay Now</Button>
            |
            <Button onClick={handleDelete} style={{backgroundColor:'red', color:'white'}}>Empty selected Item({cartCount})</Button></>}
            </p>
            <CButton color="primary" onClick={handleDrugs}>Drugs</CButton>  <CButton color="info" onClick={handleTest}>Test</CButton> <CButton color="warning" onClick={handleInvestigation}>Imaging</CButton> <CButton color="success" onClick={handleService}>Service</CButton> <CButton color='secondary' onClick={handleMiscellaneous}>Miscellaneous</CButton> <CButton color='danger' onClick={handleRefund}>Refund</CButton>
            <DocsExample href={'drug/add/'} add="OUT-PATIENTS TRANSACTION DETAILS">
				<Box>
					<CRow>
						
						<CCol>
							NAME:<b>{antenatal?.name}</b>
						</CCol>
						<CCol>
							Mobile No#: <b>{antenatal?.phone}</b>
						</CCol>
           <CCol>
							Email Address: <b>{antenatal?.email}</b>
						</CCol>
					</CRow>
					<hr />
				</Box>
              <Box sx={{width: '100%'}}>
              <Box sx={{borderBottom:1, borderColor: 'divider'}}>
                <Tabs value={values} onChange={handleChanges} aria-label='basic tabs example'>
                <Tab label='PAYMENT' {...allayProps(0)} />
                <Tab label='REFUND' {...allayProps(1)} />
    
                </Tabs>
</Box>
<CustomTabPanel value={values} index={0}>
<CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       
       <CTableHead>
       <CTableRow >
	  
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>RECEIPT NO#</CTableHeaderCell>
       <CTableHeaderCell>NARRATION</CTableHeaderCell>
	   <CTableHeaderCell>MODE OF PAYMENT</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	   <CTableHeaderCell>ACC USED</CTableHeaderCell>
       <CTableHeaderCell>CREATED_BY</CTableHeaderCell>
	   <CTableHeaderCell></CTableHeaderCell>
	   <CTableHeaderCell></CTableHeaderCell>
     <CTableHeaderCell></CTableHeaderCell>
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         outTrans.length===0? '': outTrans.map((item, index)=>{

		 return (
            <CTableRow key={index}>
           <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
	   <CTableDataCell>{item.batch_no}</CTableDataCell>
        <CTableDataCell>{item.narration}</CTableDataCell>
		<CTableDataCell>{item.transid}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
        <CTableDataCell>{item.bank}</CTableDataCell>
		<CTableDataCell>{item.user.email}</CTableDataCell>
    <CTableDataCell><Link to={`/out-patient/view/details`} state ={state + '&' + item.batch_no + '&' + item.transid} >View Details</Link></CTableDataCell>
		<CTableDataCell><Link to={`/out-patient/print/0`} state ={state + '&' + item.batch_no + '&' + item.transid} >Print</Link></CTableDataCell>
		<CTableDataCell><Link to={`/out-patient/print/0/details`} state ={state + '&' + item.batch_no + '&' + item.transid} >Print Details</Link></CTableDataCell>
       </CTableRow>
            )
		 })
           
        }
      </CTableBody>
       </CTable>

       
  </CustomTabPanel>
<CustomTabPanel value={values} index={1}>
 <RefundedOutpatient refid={state} />
</CustomTabPanel>
</Box>
     
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
  )
}
export default AntenatalPayment