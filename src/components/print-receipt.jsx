import { CCard, CCardBody, CCardHeader, CCol, CRow } from "@coreui/react";
import React, { useContext, useRef } from 'react';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { useReactToPrint } from 'react-to-print';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import { Link, useLocation, useNavigate } from "react-router-dom";
import app from "../helpers/axiosConfig";
import { Alert } from "@mui/material";
import QrCode from "./QrCode";
import formatDate from "./formatDate";
import {formatCurreny} from './formatCurrency'
import moment from "moment";
import baseURLStatic from "../helpers/imageUrl";
import showToastMessage from "./toast";
import DefaultLogo from '../img/logo2.png'
import { AuthContext } from "../context/authContext";
import Print from "@mui/icons-material/Print";
import PrintHeader from "./print-header";
import { useState } from "react";
const DemoPaper = styled(Paper)(({ theme }) => ({
  width: '100%',
  height: 'auto',
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: 'left',
}));



export default function Print_receipt(){
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
const states = useLocation().state?.split('&')
const batch_no = states? states[1]: 0
const state = states? states[0]: 0
const transid = states? states[2]:0
var total = 0;
var dates = ''
 const [user, setUser] = React.useState([])
 const [err, setError] = React.useState('')
 const [data, setData] = React.useState([])

React.useEffect(()=>{
 const loadData = async()=>{
if(state && batch_no){
    await app.get(`/patient/${state}`)
    .then(res=>{ 
        setUser(res.data)
    })
    .catch(err=>{
    setError(<Alert severity="error">{err}</Alert>)
    })
  }
  else{
     setError(<Alert severity="error">{err}</Alert>)
  }
 }
 loadData()

 const loadPayment = async()=>{
  await app.get(`/payment/receipt/1/${batch_no}`).then(res=>{
    setData(res.data)
  }).catch(err=>{

  })
 }

 loadPayment()
}, [state, batch_no])
//===========================start of print page==================
const getPageMargins = () => {
  return `@page { margin: ${1} ${1} ${1} ${1} !important; }`;
};
const componentRef = useRef(null);
const handdlePrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: 'cedulas',
        onAfterPrint: () => alert('Print sucessful, thank you!'),
        pageStyle: getPageMargins
 })
//======================end of print page===============
    return(
    <>
     <Link onClick={handdlePrint}><Print /></Link>
     <div ref={componentRef} style={{width: '100%', height: window.innerHeight}}>
  <div id='printableDiv'>
  <CRow>
  <CCol xs={12} xl={10} style={{fontSize:'12px'}}>
  <CCard className="mb-12"  >
           
          <CCardBody>
          <DemoPaper variant="outlined">
        <CRow>
          <CCol xs={12}>
          <table width={'100%'} border={1}>
          <PrintHeader />
         <tr style={{borderBottom:'1px solid gray'}}>
         <td colSpan={3}>
         
         <CRow >
          <CCol xs={4} >
        
        <b>Payment Receipt</b>
     
          
          </CCol>
           <CCol xs={4} ></CCol>
          <CCol xs={4} > <b>{'Reciept No#:' + batch_no}</b></CCol>
          </CRow>
          </td>
         </tr>
          <tr>
          <td colSpan={3}>
    <CRow>
          <CCol xs={5} >
          <b>
         {user.firstname + ' ' + user.lastname}
         <br />
         {user.hospital_id}
         <br />
         {user.phone}
          </b>
          </CCol>
          <CCol xs={5} style={{borderLeft:'1px solid black'}}>
          <b>
          {'Batch No#: ' + batch_no }
          <br />
          {'Verification No#: ' + user.id + '/' + transid}/{currentUser?.othername}
          <br />
          {'Print Date: ' + formatDate(new Date())}
          </b>
          </CCol>
          <CCol xs={2} >
        <div style={{textAlign:'center'}}>
       {state? <QrCode value={state} />:''}
          </div>
     
          </CCol>
          </CRow>       
        </td>
        </tr>
   
   <tr style={{backgroundColor:'lightblue',borderTop:'1px solid black', borderBottom:'1px solid black'}}>
   <td colSpan={3}>
 <b>DETAILS</b>  
   </td>
   </tr>
   
   <tr style={{borderBottom:'1px solid gray'}}>
   <td width={30}>
  SN
   </td>
   <td>
  Description
 
   </td>
   <td style={{textAlign:'right'}}>
 Amount
   </td>
   </tr>
   {
    
    data.length === 0? '': data.map((item, index)=>{
     total = total + item.amount;
     dates = moment(item.updatedAt).format('llll')
      return (
      <tr style={{borderBottom:'1px solid gray'}}>
         <td>{index+1}</td>
      <td >{item.service_name}</td>
       <td style={{textAlign:'right'}}>{formatCurreny.format(item.amount)}</td>
       
      </tr>
      )
      }
    )
    
   }
    
    <tr style={{borderBottom:'1px solid gray'}}>
         <td></td>
      <td><b>Total Amount</b></td>
       <td style={{textAlign:'right'}}><b>{formatCurreny.format(total)}</b></td>
       
      </tr>
     
   </table><em>Created Date: {dates}</em>, <em style={{textAlign:'right'}}>Thank you for your patronage</em>
          </CCol>
          </CRow>
         

          </DemoPaper>
          </CCardBody>
          </CCard>
            
</CCol>
</CRow>
    </div>
    
    </div>
   
    </>        
    )
  
}