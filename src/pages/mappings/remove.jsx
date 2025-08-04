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
const DisplayRemove=(props)=>{
	const [drug, setDrug] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
const {currentUser, permissions } = useContext(AuthContext);
 const navigate = useNavigate()
 const [loading, setLoading] = useState(false)
 const [chartofaccount, setChartofaccount] = useState([])

 const [open, setOpen] = React.useState(false);
 const handleClickOpen = () => {
	if(props.arr.length === 0){
		showToastMessage('No item selected ...', 'error')
	}
	else{
   setOpen(true);
 }};

 const handleClose = () => {
   setOpen(false);
 };

 const handleSubmit = async e =>{
	try{
	
   const   tablename = props.tablename;
	  await app.delete(`/mapping/bulk/delete/1/${tablename}/${props.arr}`).then(res =>{
		showToastMessage('Transaction complete, status: ' + res.statusText, 'success')
		handleClose()
		window.location.reload()
	  }).catch(err=>{
		showToastMessage(err, 'error')
	  })
	  //--------------------------
	 }
	
	catch(err){
	  showToastMessage(err, 'error')
	}
  }

	return(
		<div>
		<form className='validateForm'>
			<p>	 <button style={{textDecoration: 'none', color: 'red', textAlign: 'right'}} onClick={handleClickOpen}>Remove</button></p>
	
		  <Dialog open={open} onClose={handleClose}>
			<DialogTitle>Remove the selected {props.title} from the mapped list </DialogTitle>
			<DialogContent>
			  <DialogContentText style={{color:'red'}}>
				Are sure you want to disassociate the selected item from the mapped list?:
			  </DialogContentText>
			  Please confirm remove ...
			</DialogContent>
			<DialogActions>
			  <Button onClick={handleClose}>Cancel</Button>
			  <Button onClick={handleSubmit} style={{backgroundColor: 'red', color:'white'}}>Remove</Button>
			</DialogActions>
		  </Dialog>
		  </form>
		</div>
	)
}
export default DisplayRemove