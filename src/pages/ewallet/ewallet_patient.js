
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
import { CCard, CCardBody, CCardHeader, CCol, CFormFeedback, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from "../../components/validateForm";
import formatDate from "../../components/formatDate";
import { formatCurreny } from "../../components/formatCurrency";



const EwalletPatient = () =>{
    const [ err, setError] = useState('')
    const [user, setUser] = useState([])
    const {currentUser, permissions } = useContext(AuthContext);
     const [loading, setLoading] = useState(false);
     const [bank, setBank] = useState([])
     const [ewallet, setEwallet] = useState(0)
    const navigate = useNavigate()
    const state = useLocation().state
    var initial = 0;
    const [initialdep, setinitialdep]=useState(0)
    const [ inputs, setInputs ] = useState({
       customer_id: state,
       uid: currentUser?.id,
       amt: 0,
       narration: "",
       vdate: formatDate(new Date()), tablename:'Patients', tableid:state, mode:'', bank:''    
    })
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
const loadBank = async()=>{
	await app.get(`/bank/bank`)
    .then(res =>{
     setBank(res.data);
    })
    .catch(err=>{
    })
}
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
        setinitialdep(res.data[0].amount)
      }).catch(err=>{
        
      })
  }
  catch(err){

  }
}
getInitialDep()
loadBank()
getUser();
getInitialDep()
 }, [permissions, state, navigate, currentUser])  
  
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        
    }
    const handleSubmit = async e =>{
       
         if(validateForm('deposit') === 0){
         setLoading(true)
         if(inputs.amt === 0 || inputs.bank === '0' || inputs.bank === '' ||inputs.mode === '' || inputs.mode === 'UNDEFINED'){
          showToastMessage('Fill the form correctly ...' , 'error')
          setLoading(false)
          return false
         }
         if(initialdep > inputs.amt){
          showToastMessage('You are not allowed to deposit less than initial deposit amount ...' , 'error')
          setLoading(false)
          return false
         }
      /*   if(initialdep === 0 || initialdep === ''){
          showToastMessage('Initial deposit is zero, please create the initial  ...' , 'error')
          setLoading(false)
          return false
         }
         */
       await app.post('/ewallet/', inputs)
       .then(res=>{
          setLoading(false)
          showToastMessage('One record added successfully.' , 'success')
          navigate('/print-receipt/deposit/details/', {state: res.data[0].customer_id + '&' + res.data[0].id + '&' + inputs.mode})
          
       })
       .catch(errs=>{
       setLoading(false)
       setError(<Alert severity='error'>Error occured: {errs}</Alert>)
        showToastMessage(errs, 'error')
       })
      
        }
    }


    
    return (
          <CRow >
<CCol xs={12} style={{fontSize:'12px'}}>
        <CCard className="mb-12" >
          <CCardBody>
            
            <DocsExample add="Add New Transaction [Cash Deposit ]"> 
            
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
        <CFormInput type="date" required value={inputs.vdate} name="vdate" onChange={handleChange} />
         </CCol>
         </CRow>
        <CRow>
        <CCol xs={12} xl={3}>
       Amount 
        <CFormInput type="number" required name="amt" value={inputs.amt} placeholder="NGN0.00" onChange={handleChange} />
        </CCol>
        
        <CCol xs={12} xl={3}>
       Initial Deposit
        <CFormInput type="text" name="initialdep" id="initialdep" value={formatCurreny.format(initialdep)}/>
        </CCol>
        
        <CCol xs={12} xl={6}>
        Narration
        <CFormTextarea required name="narration" placeholder="Narration" value={inputs.narration} onChange={handleChange} />
        </CCol>
        </CRow>
      <CRow>
      <CCol xs={12} xl={6}>
        Mode of payment
        <CFormSelect required name="mode" onChange={handleChange}>
        <option value={'UNDEFINED'}>--select--</option>
          <option value={'POS'}>POS</option>
           <option value={'Cash'}>Cash</option>
            <option value={'Transfer'}>Transfer</option>
        </CFormSelect>
        <CFormFeedback invalid>Example invalid select feedback</CFormFeedback>
      </CCol>
      <CCol xs={12} xl={6}>
        Bank Used
        <CFormSelect required name='bank' onChange={handleChange}>
			<option value={0}>--select--</option>
			{
				bank.length === 0?'': bank.map((item)=>(
					<option key={item.id} value={item.id}>{item.acc_number + ''+ item.acc_name}</option>
				))
			}
		</CFormSelect>
      </CCol>
      <CCol xs={12} xl={6}>
      <br />
          {permissions.indexOf("MAKE_DEPOSIT") > -1? 
       <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={(e) => handleSubmit()
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Save</span>
        </LoadingButton>       
        <Goback url='/' />
          </Stack>  :  <Goback url='/' />}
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

export default EwalletPatient