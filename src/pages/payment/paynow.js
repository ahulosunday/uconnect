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
const Paynows =()=>{
	const [patients, setPatients] = useState([]);
	const [data, setData] = useState([]);
	const [bank, setBank] = useState([])
	const state = useLocation().state
const {currentUser, permissions } = useContext(AuthContext);
 const navigate = useNavigate()
const [sumAmt, setSumAmt]= useState(0)
const [loadingSubmit, setloadingSubmit] = useState(false)
const [loadingCancel, setloadingCancel] = useState(false)
const [ewallet, setEwallet] = useState(0)
 const [ inputs, setInputs ] = useState({
	editedby: currentUser.id, narration: '', bank:0, payment_type: '', id:state, patient_type:'patient',vdate: formatDate(new Date())
	
 })
 const [open, setOpen] = useState(true);
 
 useEffect(()=>{
	if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
		navigate('/')
	  }
const loadPatient = async e =>{
	await app.get(`/patient/${state}`)
    .then(res =>{
     setPatients(res.data);
    })
    .catch(err=>{
    })
	
}

const getAmount = async()=>{
	await app.get(`/cart/${state}/1`).then(res=>{
		setSumAmt(res.data[0].total_amount)
	}).catch(err=>{

	})
}
loadPatient();
getAmount()
const loadBank = async()=>{
	await app.get(`/bank/bank`)
    .then(res =>{
     setBank(res.data);
    })
    .catch(err=>{
    })
}
const getAmountEwallet = async() =>{
	try{
		await app.get(`/ewallet/customer/1/${state}/`).then(res=>{
setEwallet(res.data[0].amount)
		}).catch(err=>{
		  
		})
	}
	catch(err){

	}
  }
loadBank();
getAmountEwallet()
 }, [currentUser, permissions, navigate])
 const handleChange = async e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	}
	
 const handleSubmit = async e =>{
	try{

var used = document.getElementById('used')

if(inputs.bank === 0 || inputs.payment_type === '' || inputs.narration === '' || state === null){
	showToastMessage('Invalid selection found!', 'error')
}
else{
	if(used.checked ){
		if(ewallet >= sumAmt){
		setloadingSubmit(true)
		await app.post('/payment', inputs).then(async res=>{
//====================================
await app.post('/ewallet/', {customer_id: state,
	uid: currentUser?.id,
	amt: '-' + sumAmt,
	narration: 'Apply from deposit:  ' + inputs.narration ,
  mode: inputs.payment_type,
	vdate: inputs.vdate, tablename:'Patients', tableid:state, bank: inputs.bank  })

//-------------------------------
	   setloadingSubmit(false)
	   setData(res.data)
		   showToastMessage('Transaction complete with status:' + res.statusText, 'success')
		   navigate(`/print-receipt/1`, {state: state + '&' + res.data[0].batch_no + '&' + res.data[0].transid})
		}).catch(err=>{
		   setloadingSubmit(false)
		   showToastMessage('Transaction complete with status:' + res.statusText, 'error')
		})}
		else {
			showToastMessage('Insufficient fund', 'error')
		}
	}
	else{

	setloadingSubmit(true)

 await app.post('/payment', inputs).then(res=>{
setloadingSubmit(false)
setData(res.data)
	showToastMessage('Transaction complete with status:' + res.statusText, 'success')
	navigate(`/print-receipt/1`, {state: state + '&' + res.data[0].batch_no + '&' + res.data[0].transid})
 }).catch(err=>{
	setloadingSubmit(false)
	showToastMessage('Transaction complete with status:' + res.statusText, 'error')
 })
 
	}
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
			Make Payment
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
		<h6>{patients?.firstname + ' ' + patients?.lastname + '  [' + patients?.hospital_id + ']'}</h6>
			 </Typography>
		  <Typography gutterBottom>
			Available:<b>{formatCurreny.format(ewallet)}</b> 
			 </Typography>
		  <Typography gutterBottom>
			Amount
<CFormInput type='text' value={formatCurreny.format(sumAmt)} readOnly />
		  </Typography>
		  <Typography gutterBottom>
			Value Date
			<CFormInput name='vdate' value={inputs.vdate} onChange={handleChange} type='date' />
			</Typography>
			<Typography gutterBottom>
				Bank Account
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
			Narration
			<CFormTextarea name='narration' value={inputs.narration} onChange={handleChange} />
			</Typography>
			<Typography gutterButton>
			 <input type='checkbox' id='used' /> Use Available fund?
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
          <span>Continue</span>
        </LoadingButton> <LoadingButton  size="small"
          onClick={handlex }
          style={{backgroundColor:'gray'}}
          loading={loadingCancel}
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
export default Paynows