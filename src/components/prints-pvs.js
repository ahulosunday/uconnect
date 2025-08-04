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
import numberToWords from "../helpers/number2word";
import PrintHeader from "./print-header";
const DemoPaper = styled(Paper)(({ theme }) => ({
  width: '100%',
  height: 'auto',
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: 'left',
}));



export default function PrintPV(){
    
  const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
const states = useLocation()?.state
var total = 0;
 const [user, setUser] = React.useState([])
 const [err, setError] = React.useState('')
 const [data, setData] = React.useState([])
 const [info, setInfo] = React.useState([])
React.useEffect(()=>{
 const loadData = async()=>{
if(states){
    await app.get(`/pv-header/${states?.id}/1`)
    .then(res=>{ 
        setUser(res.data)
    })
    .catch(err=>{
    setError(<Alert severity="error">{err}</Alert>)
    })
  }
  else{
    navigate('/')
     setError(<Alert severity="error">{err}</Alert>)
  }
 }
 loadData()

}, [states])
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
          <CCol xs={5} >
              
      <b>E-Payment Voucher  </b>
          
          </CCol>
           <CCol xs={2} ></CCol>
            <CCol xs={5} >  <b>{'Serial No#: 0000' + states?.id}</b></CCol>
       
          </CRow>
          </td>
         </tr>
         <tr style={{borderBottom:'1px solid gray'}}>
            <td colSpan={3}>
                <b>Subject: </b> {user?.chart_of_account?.name}
            </td>
         </tr>
          <tr>
          <td colSpan={3}>
    <CRow>
          <CCol xs={5} >
          <b>
          {'Date: ' + formatDate(new Date(user?.vdate))}
          <br />
            Batch: {user?.batchno}
         <br />
        Receiver:  {user?.payee}
        <br />
          {'Verification No#: ' + user?.id + '/' + user?.voucherno}/{currentUser?.othername}
          </b>
          </CCol>
          <CCol xs={5} style={{borderLeft:'1px solid black'}}>
          <b>
          Narration:</b> {user?.narration}
          </CCol>
          <CCol xs={2} >
        <div style={{textAlign:'center'}}>
       {states? <QrCode value={currentUser?.id} />:''}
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
   <td>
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
    
    user?.pv_details?.length === 0? '': user?.pv_details?.map((item, index)=>{
     total = total + item.amount;
      return (
      <tr style={{borderBottom:'1px solid gray'}}>
         <td>{index+1}</td>
      <td>{item.acc_number}</td>
       <td style={{textAlign:'right'}}>{formatCurreny.format(item.amount)}</td>
       
      </tr>
      )
      }
    )
    
   }

    <tr style={{borderBottom:'1px solid gray'}}>
         
      <td><b>Amount in Figure:</b></td>
      <td></td>
       <td style={{textAlign:'right'}}><b>{formatCurreny.format(total)}</b></td>
       
      </tr>
      <tr>
        <td colSpan={3}><b>Amount in word: </b> {numberToWords(total)} Naira Only</td>
      </tr>
     
   </table>
   <br />
   <table>
<tr>
    <td><br /> Prepared By: -------------------------------------  Date:  ----------------</td>
    <td><br /> Checking officer:  ------------------------  Date:  -------------</td>
</tr>
<tr>
    <td>
        <br />
Paying Officer: ----------------------  Date:  ------------
    </td>
    <td> 
        <br />
 Approved By ------------------------ Date:  -------------
    </td>
</tr>

   </table>
  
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