
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useNavigate, useLocation } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import app from '../../helpers/axiosConfig'
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from "../../components/toast";
import {Alert, Stack } from "@mui/material";
import { CCard, CCardBody, CCardHeader, CCol, CFormFeedback, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from "../../components/validateForm";
import formatDate from "../../components/formatDate";
import { formatCurreny } from "../../components/formatCurrency";
import moment from "moment";


const EwalletPatientDeposit = () =>{
    const [ err, setError] = useState('')
    const [user, setUser] = useState([])
    const {currentUser, permissions } = useContext(AuthContext);
     const [loading, setLoading] = useState(false);
     const [data, setData] = useState([])
     const [ewallet, setEwallet] = useState(0)
    const navigate = useNavigate()
    const state = useLocation().state
    var initial = 0;
    const [initialdep, setinitialdep]=useState(0)
 useEffect(()=>{
if(!(permissions.indexOf("MAKE_DEPOSIT") > -1) || !state ){
    navigate('/')
}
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
const getData = async() =>{
    try{
        await app.get(`/initialdeposit/${state}/1/2/3`).then(res=>{
  setData(res.data)
        }).catch(err=>{
          
        })
    }
    catch(err){
  
    }
  }
  getData()
const getAmount = async() =>{
  try{
      await app.get(`/ewallet/customer/1/${state}/`).then(res=>{
setEwallet(res.data[0].amount)
      }).catch(err=>{
        
      })
  }
  catch(err){

  }
}
getAmount()
const getInitialDep = async() =>{
  try{
      await app.get(`/initialdeposit/${state}/sum/patient/1/2`).then(res=>{
        setinitialdep(res.data.amount)
      }).catch(err=>{
        
      })
  }
  catch(err){

  }
}
getInitialDep()
getUser();
getInitialDep()

 }, [permissions, state, navigate, currentUser])  
      
    return (
        <DocsExample href="ewallet/add" add="Previous Transactions - Initial Deposits">
        <p style={{textAlign:'right'}}>Available Balance: {formatCurreny.format(ewallet)}</p>
        <p>Name: {user.hospital_id + ' ' + user.firstname + ' ' + user.lastname}</p>
               <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
               <CTableHead>
               <CTableRow>
               <CTableHeaderCell>Date</CTableHeaderCell>
               <CTableHeaderCell>Value Date</CTableHeaderCell>
              <CTableHeaderCell>Narration</CTableHeaderCell>
               <CTableHeaderCell>Amount</CTableHeaderCell>
              
               <CTableHeaderCell>Status</CTableHeaderCell>
               </CTableRow>
               </CTableHead>
               <CTableBody>
        {
            data.length === 0? '': data.map((item)=>{
                return(
               
            <CTableRow key={item.id}>
                  <CTableDataCell>{moment(item.createdAt).format('YYYY Do MMMM')}</CTableDataCell>
                  <CTableDataCell>{moment(item.date).format('YYYY Do MMMM')}</CTableDataCell>
                 <CTableDataCell>{item.description}</CTableDataCell>
                <CTableDataCell>{item.amount}</CTableDataCell>
             
                <CTableDataCell>{item.paid===1? 'Paid':'Unpaid'}</CTableDataCell>
            </CTableRow>
                 
                )
            })
        }
              
                </CTableBody>
                </CTable>
                </DocsExample>
       
    )
}

export default EwalletPatientDeposit