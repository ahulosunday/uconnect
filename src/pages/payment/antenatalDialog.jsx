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
const AntenatalDialog=(prop)=>{
	const [antenatal, setAntenatal] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
const {currentUser, permissions } = useContext(AuthContext);
 const navigate = useNavigate()
 const [loading, setLoading] = useState(false)
 const [ inputs, setInputs ] = useState({ name: "a" })
 const [open, setOpen] = React.useState(false);
 const handleClickOpen = () => {
	
   setOpen(true);
 };

 const handleClose = () => {
   setOpen(false);
 };

 useEffect(()=>{
	const loadantenatal = async e =>{
		try{
	await app.get(`/getAllWithName/get/${inputs.name}/1/`)
    .then(res =>{
     setAntenatal(res.data);
	 })
    .catch(err=>{
 //showToastMessage('Error occured while loading antenatals' + err, 'error')
    })
}
catch(errs){

}
	
}
loadantenatal();
 }, [inputs])

 const handleChange = async e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
 const handleSubmit = async e =>{
	try{
	var ids = document.getElementById('ids').value;
	if(ids === ''){
		showToastMessage('No item selected, please select out-patient and try again')
	}
	else{
		const id = ids.split(' ')[0]
		if(id === '' && id === null){
			showToastMessage('No item selected, please select out-patient and try again')
		}
		else { 
			await app.get(`/outpts/${id}`)
				  .then(res=>{
					if(prop.type === 'Payment')
					navigate('/antenatal/payment/1',{state: res.data.outpt_id})
					 else if(prop.type === 'Reports')
					 navigate('/out-patient/report/statement',{state: res.data.outpt_id})
					
					

				  })
				  .catch(err=>{
				  showToastMessage('Unable to load data, reasons:Invalid user found', 'error')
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
			<DialogTitle>Out-Patient Dialog </DialogTitle>
			<DialogContent>
			  <DialogContentText>
				Please select the Out-Patient you want to work on:
			  </DialogContentText>
			
			<input type="text" list="antenatal_id" id="ids" name='name' onChange={handleChange} 
			 style={{width: '100%', borderTop:'none'}} />
	<datalist id="antenatal_id">
	{antenatal.map((item)=>(
	<option width ={100} key={item.outpt_id} id={item.outpt_id} value={item.outpt_id + ' ' + item.name } />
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
export default AntenatalDialog