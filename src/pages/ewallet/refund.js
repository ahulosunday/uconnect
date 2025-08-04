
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
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from "../../components/validateForm";
import formatDate from "../../components/formatDate";
import { formatCurreny } from "../../components/formatCurrency";
import moment from "moment";



const EwalletPatientRefud = () =>{
    const [ err, setError] = useState('')
    const [user, setUser] = useState([])
    const {currentUser, permissions } = useContext(AuthContext);
     const [loading, setLoading] = useState(false);
    const navigate = useNavigate()
    const state = useLocation().state
    const [bank, setBank] = useState([])
    const [ewallet, setEwallet] = useState(0)
    const [ inputs, setInputs ] = useState({
       customer_id: state,
       uid: currentUser?.id,
       amt: 0,
       narration: "",
       vdate: formatDate(new Date()), tablename:'Patients', tableid:state, mode:'', bank: ''     
    })
 useEffect(()=>{
if(!(permissions.indexOf("MAKE_REFUND") > -1) || !state ){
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
getUser();
const loadBank = async()=>{
	await app.get(`/bank/bank`)
    .then(res =>{
     setBank(res.data);
    })
    .catch(err=>{
    })
}
loadBank()
const getAmount = async() =>{
  try{
      await app.get(`/ewallet/customer/1/${state}/`).then(res=>{
setEwallet(res.data[0].amount)
      }).catch(err=>{
        showToastMessage(err, 'error')
      })
  }
  catch(err){
    showToastMessage(err, 'error')
  }
}
getAmount()
 }, [permissions, state, navigate, currentUser])  
  
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        
    }

    const handleInitialDeposit = async e =>{
      try{
        var amt = document.getElementById('amt').value
        if( (parseFloat(amt) > 0)){
        await app.post('/initialdeposit/', {
          patient_id: state,
          date: moment(new Date()).format('YYYY MM DD'),
          paid: 0,
          amount: amt,
          description: inputs.narration ,
          patient_type: inputs.mode,
          hospital_id: inputs.bank,
          editedby: currentUser?.id, 
           })
             .then(res=>{
                setLoading(false)
                showToastMessage('One record added successfully.' , 'success')
             })
             .catch(errs=>{
             setLoading(false)
              showToastMessage(errs, 'error')
             })
            }
      }

      catch(err){

      }
    }
    const handleSubmit = async e =>{
       try{
         if(validateForm('deposit') === 0){
         setLoading(true)
		 var amt = document.getElementById('amt').value
    
    const result = await app.get(`/ewallet/customer/1/${state}/`)
    if(result.data[0].amount - amt >= 0){
      
       await app.post('/ewallet/', {customer_id: state,
		uid: currentUser?.id,
		amt: '-' + amt,
		narration: inputs.narration ,
      mode: inputs.mode,
		vdate: inputs.vdate, tablename:'Patients', tableid:state, bank: inputs.bank  })
       .then(res=>{
          setLoading(false)
          showToastMessage('One record added successfully.' , 'success')
          
          navigate('/print-receipt/deposit/details/', {state: res.data[0].customer_id + '&' + res.data[0].id + '&' + inputs.mode})
       })
       .catch(errs=>{
       setLoading(false)
       setError(<Alert severity='error'>{errs}</Alert>)
        showToastMessage(errs, 'error')
       })
      
        }
        else{
          setLoading(false)
          showToastMessage('Insufficient Fund.' , 'error')
        }
      }
    }
    catch(err){
      setLoading(false)
      showToastMessage(err, 'error')
    }
  }


    
    return (
          <CRow >
<CCol xs={12} style={{fontSize:'12px'}}>
        <CCard className="mb-12" >
          <CCardBody>
            
            <DocsExample add="Cashout"> 
            <p style={{textAlign:'right'}}>Available Balance: {formatCurreny.format(ewallet)}</p>
         <form className="deposit">
         <CRow>
         <CCol xs={12} xl={6}>
       Name
       <CFormInput type="text" name="name"  value={user.hospital_id + ' ' + user.firstname + ' ' + user.lastname}  />
      <CFormInput name='customer_id' value={user.id} type='hidden' />
         </CCol>
         <CCol xs={12} xl={6}>
       Value Date
        <CFormInput type="date" name="vdate" onChange={handleChange} value={inputs.vdate} />
         </CCol>
         </CRow>
        <CRow>
        <CCol xs={12} xl={6}>
       Amount 
        <CFormInput type="number" name="amt" value={inputs.amt} id ='amt' placeholder="NGN0.00" onChange={handleChange} />
        </CCol>
        <CCol xs={12} xl={6}>
        Narration
        <CFormTextarea  name="narration" placeholder="Narration" value={inputs.narration} onChange={handleChange} />
        </CCol>
        </CRow>
      <CRow>
      <CCol xs={12} xl={6}>
        Mode of payment
        <CFormSelect name="mode" onChange={handleChange}>
        <option value={'UNDEFINED'}>--select--</option>
          <option value={'POS'}>POS</option>
           <option value={'Cash'}>Cash</option>
            <option value={'Transfer'}>Transfer</option>
        </CFormSelect>
      </CCol>
      <CCol xs={12} xl={6}>
      Bank Used
        <CFormSelect name='bank' onChange={handleChange}>
			<option value={0}>--select--</option>
			{
				bank.length === 0?'': bank.map((item)=>(
					<option key={item.id} value={item.id}>{item.acc_number + ''+ item.acc_name}</option>
				))
			}
		</CFormSelect>
      </CCol>
      <CCol xs={12} xl={12}>
      <br />
         
       <Stack direction="row" spacing={1}> 
       {permissions.indexOf("MAKE_REFUND_EXCESS") > -1? 
        <LoadingButton size="small"
          onClick={(e) => handleSubmit()
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Cashout</span>
        </LoadingButton>
        
: ''}
{permissions.indexOf("MAKE_INITIAL_DEPOSIT") > -1?
      <LoadingButton size="small"
          onClick={(e) => handleInitialDeposit()
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Initial Deposit</span>
        </LoadingButton>  
:''}
        <Goback url='/' />
          </Stack> 
      </CCol>
      </CRow>      
           <CRow><CCol>{err}</CCol></CRow>
         </form>
 </DocsExample>
 </CCardBody>
 </CCard>
 </CCol>
 </CRow>
       
    )
}

export default EwalletPatientRefud