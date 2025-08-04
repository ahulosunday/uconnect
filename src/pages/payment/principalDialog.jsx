import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Select from 'react-select';
import { formatCurreny } from '../../components/formatCurrency';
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
import AsyncSelect from 'react-select/async';


const PrincipalDialog=(prop)=>{
	const [patient, setPatient] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
const {currentUser, permissions } = useContext(AuthContext);
 const navigate = useNavigate()
 const [loading, setLoading] = useState(false)
 const [ inputs, setInputs ] = useState({
	fullname: "Joy"})
 const [open, setOpen] = React.useState(false);


 const handleClickOpen = () => {
	
   setOpen(true);
 };

 const handleClose = () => {
   setOpen(false);
 };

 useEffect(()=>{
const loadPatient = async e =>{
	await app.get(`/patient/get/${inputs.fullname}/1/hmo`)
    .then(res =>{
    setPatient(res.data);
    
    })

    .catch(err=>{
 //showToastMessage('Error occured while loading patients' + err, 'error')
    })
	
}
loadPatient();


 }, [inputs ])

 const handleChange = async e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))

	
	
}
 const handleSubmit = async e =>{
	try{
	var ids = document.getElementById('ids').value;
	if(ids === ''){
		showToastMessage('No patient selected, please select patient and try again')
	}
	else{
		const id = ids.split(' ')[0]
		if(id === '' && id === null){
			showToastMessage('No patient selected, please select patient and try again')
		}
		else {
			await app.get(`/patient/hmo/${id}/1/2`)
			.then(async res=>{
			if(prop.type === 'Payment')
		navigate('/principal/payment/1',{state: res.data.id})
		else if(prop.type === 'Deposit')
		navigate('/ewallet/1',{state: res.data.id})
		 else if(prop.type === 'Refund')
		 navigate('/payment/refund/transaction',{state: res.data.id})
		 else if(prop.type === 'Reports')
		 navigate('/payment/transaction/history',{state: res.data.id})
		 else if(prop.type === 'Billings')
		 navigate('/billings/1',{state: res.data.id})
			}).catch(err=>{
				showToastMessage('Invalid patient selected, please select patient and try again')
			})

}
	}
	


	 }
	
	catch(err){
	  showToastMessage(err, 'error')
	}
  }
 

	return(
		<div>
	
			<Link onClick={handleClickOpen}>{prop.type}</Link>
		<form className='validateForm'>
		 
		  <Dialog open={open} onClose={handleClose}>
			<DialogTitle> ---NHIS Principal Patient Dialog----</DialogTitle>
			<DialogContent>
			  <DialogContentText>
				Please select the Principal Patient you want to work on:
			  </DialogContentText>
		  
		
			<input type="text" list="patient_id" id="ids" name='fullname' onChange={handleChange}  style={{width: '100%', borderTop:'none'}} />
	<datalist id="patient_id">
	{patient.map((item)=>(
	<option key={item.id} id={item.id} value={item.id + ' ' + item.hospital_id + ' ' + item.firstname + ' ' + item.lastname} />
	))}
	</datalist>
			</DialogContent>
			<DialogActions>
			  <Button onClick={handleClose}>Cancel</Button>
			  <Button onClick={handleSubmit}>Continue</Button>
			</DialogActions>
		  </Dialog>
		  </form>
		</div>
	)
}
export default PrincipalDialog