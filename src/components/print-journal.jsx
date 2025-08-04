import { CCard, CCardBody, CCardHeader, CCol, CRow } from "@coreui/react";
import React, { useContext, useRef, useState } from 'react';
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



export default function Print_Journal_PV(){
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
const states = useLocation()?.state
const [total1, setTotal1] = useState(0);
const [total2, setTotal2] = useState(0);
 const [data, setData] = React.useState([])
 const [info, setInfo] = React.useState([])
React.useEffect(()=>{
 const loadData = async()=>{
if(states?.id){
 let sum1 = 0
 let sum2 = 0
   const  obj = states?.id?.map((item)=>{
      if(item.t_type === 'CREDIT'){
        sum1 = sum1 + parseFloat(item.amt)
      }
      if(item.t_type === 'DEBIT'){
        sum2 = sum2 + parseFloat(item.amt)
      }

      return Object.assign({
        id: item.id,
        descr: item.descr,
        credit: item.t_type === 'CREDIT'? item.amt: '',
        debit: item.t_type === 'DEBIT'? item.amt: '',
        date: item.d_entry,


      })
    })
setTotal1(sum1)
setTotal2(sum2)
setData(obj)
  }
  else{
    navigate('/')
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
         <td colSpan={4}>
         <CRow >
          <CCol xs={5} >
              
      <b>E-Journal  </b>
          
          </CCol>
           <CCol xs={3} ></CCol>
            <CCol xs={4} >  <b> {'Print Date: ' + formatDate(new Date())}</b></CCol>
       
          </CRow>
          </td>
         </tr>
         <tr style={{borderBottom:'1px solid gray'}}>
            <td colSpan={3}>
                <b>Subject: </b>JOURNAL ENTRY
            </td>
         </tr>
         
   <tr style={{borderBottom:'1px solid gray'}}>
   <td style={{borderRight:'1px solid gray'}}>
  <b>DATE</b>
   </td>
   <td style={{borderRight:'1px solid gray'}}>
    <b>
  DESCRIPTION
 </b>
   </td>
   <td style={{textAlign:'right', borderRight:'1px solid gray'}}>
<b> CREDIT</b>
   </td>
     <td style={{textAlign:'right'}}>
 <b>DEBIT</b>
   </td>
   </tr>
   

   {
    
    data.length === 0? '': data.map((item, index)=>{
      return (
      <tr style={{borderBottom:'1px solid gray'}}>
      <td style={{borderRight:'1px solid gray'}}>{item.date}</td>
      <td style={{borderRight:'1px solid gray'}}>{item.descr}</td>
       <td style={{textAlign:'right', borderRight:'1px solid gray'}}>{item.credit ===''? formatCurreny.format(item.debit):''}</td>
       <td style={{textAlign:'right'}}>{item.debit ===''? formatCurreny.format(item.credit):''}</td>
      </tr>
      )
      }
    )
    
   }

      <tr>
        <td style={{textAlign:'right', borderRight:'1px solid gray'}}></td>
        <td style={{textAlign:'right', borderRight:'1px solid gray'}}></td>
        <td style={{textAlign:'right', borderRight:'1px solid gray'}}><b>{ formatCurreny.format(total1)}</b></td>
        <td style={{textAlign:'right', borderRight:'1px solid gray'}}><b>{ formatCurreny.format(total2)}</b></td>
      </tr>
     
   </table>
   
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