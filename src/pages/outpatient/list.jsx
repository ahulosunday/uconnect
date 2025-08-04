import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import CreateIcon from '@mui/icons-material/Create';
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
  CFormLabel,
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
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import { formatCurreny } from '../../components/formatCurrency';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { Icon } from '@mui/material';
import { AiOutlineDelete } from 'react-icons/ai';
const OutPatientView = () =>{
       const [patient, setPatient] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
       const [arrData, setArrData] = useState([])
       const [checked, setChecked] = useState([])
       const [count, setCounter] = useState(0)
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
	const [open, setOpen] = useState(false);
	const [inputs, setInputs] = useState({
		name: 'joy'
	})
	const [input, setInput] = useState({ outpt_id: '',	name: '', phone: '', address: '', email:'', addedby: currentUser.id
	})

useEffect(()=>{

const loadItem = async e =>{
 try{ 
  setLoading(true)
       await app.get(`/outpts/${startIndex}/${per_page}/${inputs.name}`)
       .then(res=>{
        setPatient(res.data.res)
        setData(res.data)
        setLoading(false)
       })
       .catch(err=>{
		setLoading(false)
        //showToastMessage('Unable to load data, reasons:'+err, 'error')
       })
       
    }catch(err){
		setLoading(false)
        // showToastMessage('Unable to load data, reason:'+ err, 'error')
        }
        
    }
   
         loadItem() 
         //===============================
if(!(permissions.indexOf("VIEW_PATIENT") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate, inputs, count])
  //=====================================

  
  const handleChange = async (e, value) => {
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    };
	const handleChanges = async (e, value) => {
		setInput(prev =>({ ...prev, [e.target.name] : e.target.value}))
		};

	const handley = () => {
		setOpen(true);
	  };
    const handleys =()=>{
      input. outpt_id =''
      input.name = ''
      input.phone= ''
      input.address= ''
      input.email=''
      input.addedby= currentUser.id
      handley()
    }
	  const handlex = () => {
		setOpen(false);
	  };
    const handleUpdate = async(e)=>{
      try{
       const outpts_id = e
       if(outpts_id === null){
        return
       }
       else{
       input.outpt_id = outpts_id
      await app.get(`/outpts/${outpts_id}`).then(res=>{
      setInput(res.data)
      handley()
      }).catch(err=>{

      })
       }
      }
      catch(err){

      }
    }
const handleSubmit = async e =>{
try{
  if(input.outpt_id === ''){
await app.post('/outpts',input ).then(res=>{
	showToastMessage('One record added successful', 'success')
	setInputs(input.name) 
  setCounter(Math.floor(Math.random() * 10))
}).catch(err=>{

})
  }
  else{
 await app.put(`/outpts/${input.outpt_id}`, input).then(res=>{
  showToastMessage('Update complete successful', 'success')
 }).catch(err=>{
  setCounter(Math.floor(Math.random() * 10))
  showToastMessage('Error occured ...' + err, 'error')
 })
  }
}
catch(err){

}
}

    return (
      <>
	    <React.Fragment>

		<Dialog
		
		  aria-labelledby="customized-dialog-title"
		  open={open}
		>
		  <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
			Add New Out-patient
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
			<CFormLabel>Name</CFormLabel>
		<CFormInput type='text' value={input.name} name='name' onChange={handleChanges}/>
			 </Typography>
			 <Typography gutterBottom>
			<CFormLabel>Phone</CFormLabel>
		<CFormInput type='text' name='phone' value={input.phone} onChange={handleChanges} />
			 </Typography>
			 <Typography gutterBottom>
			<CFormLabel>Email</CFormLabel>
		<CFormInput type='text' name='email' value={input.email} onChange={handleChanges} />
			 </Typography>
			 <Typography gutterBottom>
			<CFormLabel>Address</CFormLabel>
		<CFormTextarea  name='address' value={input.address} onChange={handleChanges} />
			 </Typography>
			 </DialogContent>
		  <DialogActions>
		  <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={handleSubmit }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Save</span>
        </LoadingButton>
		 <LoadingButton  size="small"
          onClick={handlex }
          style={{backgroundColor:'gray'}}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Cancel</span>
        </LoadingButton>
{
  input.outpt_id === null || input.outpt_id === undefined || input.outpt_id === '' ?'': 
  <Link to={'/delete'}  state={input.outpt_id +'&/out-patient/&/outpts/'} title='Delete' style={{backgroundColor:'red'}}>
    <AiOutlineDelete size={35} /></Link>
}
       
       </Stack> 
		  </DialogActions>
		</Dialog>
	  </React.Fragment>
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
        
          <CCardBody>
            <p className="text-medium-emphasis small">
              This page display list of Out-patients
            </p>
           
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" name='name' placeholder='Search by Out-Patient name' className='form-control' type="text" onChange={handleChange} />
      </CInputGroup>
            <DocsExample href={'/out-patient/'}  add="OUT-PATIENT LIST" >
				<CButton onClick={handleys}>Add New</CButton>
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell></CTableHeaderCell>
       <CTableHeaderCell>NAME</CTableHeaderCell>
	   <CTableHeaderCell>MOBILE</CTableHeaderCell>
	   <CTableHeaderCell>EMAIL</CTableHeaderCell>
	   <CTableHeaderCell>ADDRESS</CTableHeaderCell>
       <CTableHeaderCell>CREATED_BY</CTableHeaderCell>
       
	   
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (patient.length ===0?'':patient.map((item)=>(
            <CTableRow key={item.outpt_id}>
            <CTableDataCell><Link id='outpt_id' onClick={()=>{handleUpdate(item.outpt_id)}} title='Edit'><CreateIcon /></Link></CTableDataCell>
            <CTableDataCell>{item.name}</CTableDataCell>
	   <CTableDataCell>{item.phone}</CTableDataCell>
       <CTableDataCell>{item.email}</CTableDataCell>
	   <CTableDataCell>{item.address}</CTableDataCell>
       <CTableDataCell>{item.user.email}</CTableDataCell>
      
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" /><p>Total Count: {data.totalItems}</p>
      <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
    </Stack>
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
    
      </>  
        
       
       
    )
}

export default OutPatientView