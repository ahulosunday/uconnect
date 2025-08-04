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
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import { formatCurreny } from '../../components/formatCurrency';
import { styled } from '@mui/material/styles';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import moment from 'moment';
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
	CFormCheck,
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
import formatDate from '../../components/formatDate';
import CustomizedTreeViewDialogEVoucher from '../chart_of_account/chartEVoucher';
const payMiscellaneous =()=>{
	const [patients, setPatients] = useState([]);
	const [data, setData] = useState([]);
	const [dstate, setDstate] = useState(0);
	const [bank, setBank] = useState([])
    const [chartofaccount, setChartofaccount] = useState([])
	const state = useLocation()?.state
const {currentUser, permissions } = useContext(AuthContext);
 const navigate = useNavigate()
const [loadingSubmit, setloadingSubmit] = useState(false)
 const [ inputs, setInputs ] = useState({
	editedby: currentUser.id, narration: '', amount:0, service_name: 'Outpts_Miscellanous', chartofAccount:1, bank:0, payment_type: '', id:state,vdate: formatDate(new Date())
	
 })
 const [open, setOpen] = useState(true);
 
 useEffect(()=>{
	if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
		navigate('/')
	  }
const loadPatient = async e =>{
	await app.get(`/outpts/${state}`)
    .then(res =>{
     setPatients(res.data);
	 setDstate(state)
    })
    .catch(err=>{
    })
	
}
loadPatient();

const loadBank = async()=>{
	await app.get(`/bank/bank`)
    .then(res =>{
     setBank(res.data);
    })
    .catch(err=>{
    })
}

loadBank();
	const loadChart = async e =>{
    		await app.get('/chart/of/account/getChartofaccount/lookup/0')
			.then(res =>{
			 setChartofaccount(res.data);
			})
			.catch(err=>{

			})

		}
		loadChart()
		
 }, [currentUser, permissions, navigate])
 const handleChange = async e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	}
	
 const handleSubmit = async e =>{
	try{
		inputs.chartofAccount = document.getElementById('chartofAccount').value
if(inputs.bank === 0 || inputs.payment_type === '' || inputs.narration === '' || dstate === null || inputs.chartofAccount === null){
	showToastMessage('Invalid selection found!', 'error')
}
else{

	setloadingSubmit(true)
 await app.post('/payment/addoutpatient/addoutpatientMiscellaneous/0', inputs).then(res=>{
setloadingSubmit(false)

	navigate(`/out-patient/print/0`, {state: dstate + '&' + res.data.batch_no + '&' + res.data.transid})
 }).catch(err=>{
	setloadingSubmit(false)
	showToastMessage('Transaction complete with status:' + res.statusText, 'error')
 })
 
	
}
	 }
	
	catch(err){
	  showToastMessage(err, 'error')
	}
  }

	const handley = () => {
	  setOpen(true);
	};
	const handlex = () => {
	  setOpen(false);
	};
  
	return (
	  <React.Fragment>
		<Button variant="outlined" primary onClick={handley}>
	Pay Now
		</Button>
		<Dialog
		  onClose={handlex}
		  aria-labelledby="customized-dialog-title"
		  open={open}
		>
		  <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
			Miscellaneous Payment
		  </DialogTitle>
		  <IconButton
			aria-label="close"
			onClick={handlex}
			sx={{
			  position: 'absolute',
			  right: 8,
			  top: 8,
			  color: (theme) => theme.palette.grey[500],
			}}
		  >
			<CloseIcon />
		  </IconButton>
		  <DialogContent dividers>
		   <Typography gutterBottom>
		<h3>{patients?.name}</h3>
			 </Typography>
		  <Typography gutterBottom>
			Amount
<CFormInput type='number' name='amount' value={inputs.amount} onChange={handleChange} />
		  </Typography>
		  <Typography gutterBottom>
			Value Date
			<CFormInput name='vdate' value={inputs.vdate} onChange={handleChange} type='date' />
			</Typography>
			<Typography gutterBottom>
			Bank Account [DEBIT]
		<CFormSelect name='bank' onChange={handleChange}>
			<option value={0}>--select--</option>
			{
				bank.length === 0?'': bank.map((item)=>(
					<option key={item.id} value={item.id}>{item.acc_number + ''+ item.acc_name}</option>
				))
			}
		</CFormSelect>
			</Typography>
			<Typography gutterBottom>
			Mode of payment
			<CFormSelect name='payment_type' onChange={handleChange}>
			<option value={0}>--select--</option>
				<option value={'POS'}>POS</option>
				<option value={'Transfer'}>Transfer</option>
				<option value={'Cash'}>Cash</option>
			</CFormSelect>
			</Typography>
            <Typography gutterBottom>
               COA [CREDIT]
			   <CInputGroup className="mb-3">
                        <CustomizedTreeViewDialogEVoucher url={'/out-patient/miscellaneous/payment/0'}  />
                    <CFormInput type="hidden" value={state?.id}  name="chartofAccount" id="chartofAccount"/>
                    <CFormInput type="text" value={state?.name} readOnly  placeholder="account" name="acc_number" id='acc_number'/>
                    </CInputGroup>
				
            </Typography>
			<Typography gutterBottom>
			Narration
			<CFormTextarea name='narration' value={inputs.narration} onChange={handleChange} />
			</Typography>
		  </DialogContent>
		  <DialogActions>
		  <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={handleSubmit }
          endIcon={<SendIcon />}
          loading={loadingSubmit}
          loadingPosition="end"
          variant="contained"
        >
          <span>Pay Now</span>
        </LoadingButton> <LoadingButton  size="small"
          onClick={handlex }
          style={{backgroundColor:'gray'}}
          loading={loadingSubmit}
          loadingPosition="end"
          variant="contained"
        >
          <span>Cancel</span>
        </LoadingButton>
       </Stack> 
		  </DialogActions>
		</Dialog>
	  </React.Fragment>
	)
		}
export default payMiscellaneous