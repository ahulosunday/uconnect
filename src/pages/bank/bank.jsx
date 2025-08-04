import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useNavigate, useLocation } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import { Stack } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CInputGroup, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import moment from 'moment';
import CustomizedTreeViewDialogEVoucher from '../chart_of_account/chartEVoucher';


const Bank = () =>{
    const [loading, setLoading] = useState(false);
	const state = useLocation()?.state
    const [country, setCountry] = useState([])
    const [regions, setRegion] = useState([])
    const [states, setStates] = useState([])
	 const {currentUser, permissions } = useContext(AuthContext);
	const [inputs, setInputs]= useState({acc_name: '', acc_number:'', acc_type: 'Current', bank: '', entity_id: currentUser.id, chart_of_account_id:1, tdate: moment()})
	const [chartofaccount, setChartofaccount]= useState([])
   
    const navigate = useNavigate()
  const [err, setErr] = useState('')
	useEffect(()=>{
		const loadChart = async e =>{
    		await app.get('/chart/of/account/getChartofaccount/lookup/0')
			.then(res =>{
			 setChartofaccount(res.data);
			})
			.catch(err=>{

			})

		}
		loadChart()
		if(state?.state){
			const loadEdit = async e=>{
				await app.get(`/bank/1/0/${state?.state}`)
				.then(res=>{
					setInputs(res.data)
				})
				.catch(err=>{

				})
			}
			loadEdit()

			
		}
	}, [state])
	const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
		
    }
	const handleUpdate = async e=>{
		if(validateForm('bank')===0){
			setLoading(true)
			await app.put(`/bank/${state?.state}`, inputs).then(res=>{
			showToastMessage('One record updated successfully', 'success')
			setLoading(false)
		}).catch(err=>{
			
			showToastMessage('Error occured: ' + err, 'error')
			setLoading(false)
		})
		
	  }
	}
	const handleSubmit =async e =>{
		if(validateForm('bank')===0){
			setLoading(true)
			await app.post('/bank/bank/add', inputs).then(res=>{
			showToastMessage('One record added successfully', 'success')
			setLoading(false)
		}).catch(err=>{
			showToastMessage('Error occured: ' + err, 'error')
			setLoading(false)
		})
		
	  }
	}
	return(
		<CRow >
		<CCol xs={12} style={{fontSize:'12px'}}>
				<CCard className="mb-12" >
				 <CCardHeader style={{backgroundColor:'skyblue'}}>
					<strong style={{color:'white'}}>ADD BANK ACCOUNT</strong>
				  </CCardHeader>
				  <CCardBody>
					
					<DocsExample add="bank"> 
				 <form className="bank">
				 <CRow>
				 <CCol xs={12}>
				 Account Name
			   <CFormInput type="text" name="acc_name" value={inputs.acc_name} placeholder="AccountName" onChange={handleChange}  />
				 </CCol>
				 <CCol xs={12}>
				 Account Number
				<CFormInput type="text" name="acc_number" value={inputs.acc_number} placeholder="Account No" onChange={handleChange} />
				 </CCol>
				 <CCol xs={12}>
				 Bank Name
				<CFormInput type="text" name="bank" value={inputs.bank} placeholder="Bank Name" onChange={handleChange} />
				 </CCol>
				 </CRow>
				<CRow>
				<CCol xs={12}>
				Account Type
				<CFormSelect type="text" name="acc_type" placeholder="Account Type" onChange={handleChange}>
					<option id="Savings" selected={inputs.acc_type ==='Savings'? true: false} value={'Savings'}>Savings</option>
					<option id="Current" selected={inputs.acc_type ==='Current'? true: false} value={'Current'}>Current</option>
				</CFormSelect>
				</CCol>
				{
					state?.state? '':
				<CCol xs={12}>
				COA
				<CInputGroup className="mb-3">
                        <CustomizedTreeViewDialogEVoucher url={'/bank/add'}  />
                    <CFormInput type="hidden" value={state?.id}  name="chart_of_account_id" id="chart_of_account_id"/>
                    <CFormInput type="text" value={state?.name} readOnly  placeholder="account" name="acc_number" id='acc_number'/>
                    </CInputGroup>
				</CCol>
}
				</CRow>
			  <CRow>
			  <CCol xs={12}>
			  <br />
				  {permissions.indexOf("ADD_COUNTRY") > -1? 
			   <Stack direction="row" spacing={1}> 
			  
				   {
					state?.state?
				  
				   <LoadingButton size="small"
				  onClick={handleUpdate}
				  endIcon={<SendIcon />}
				  loading={loading}
				  loadingPosition="end"
				  variant="contained"
				>
				  <span>Update</span>
                   </LoadingButton> 
:  <LoadingButton size="small"
onClick={handleSubmit}
endIcon={<SendIcon />}
loading={loading}
loadingPosition="end"
variant="contained"
>
<span>Submit</span>
 </LoadingButton> }
				<Goback url='/bank/' />
				  </Stack>  :  <Goback url='/bank/' />}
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

export default Bank;