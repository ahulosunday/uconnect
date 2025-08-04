import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import showToastMessage from '../../components/toast';
import moment from 'moment';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import app from '../../helpers/axiosConfig';
import { pin } from '../../helpers/customAlphabet';
import { render } from "@react-email/render";
import hostUrl from '../../helpers/hostUrl';
import { AuthContext } from '../../context/authContext';
import validateForm from '../../components/validateForm';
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
export default function ChangeRoleUser (){
 const [open, setOpen] = React.useState(true);
   const [valids, setValid] = React.useState(false)
    const {currentUser } = React.useContext(AuthContext);
	const [role, setRole] = React.useState([]);
	const [data, setData] = React.useState([]);
    const navigate = useNavigate()
    const states = useLocation().state
    const id = states.split('&')[0]
    const name = states.split('&')[1]
    const back = states.split('&')[2]
    const handleClose = () => {
        try{
             setOpen(false);
    navigate(`${back}`)
        }
        catch(err){
            return
        }
   
  };
  const handleClickOpen = () => {
    setOpen(true);
  };

  React.useEffect(()=>{
   if(id !== 0 || id !== '')
   setValid(true)

   const loadItem = async e =>{
    try{
         
    await app.get(`/role/${1}/${1000}`)
    .then(res=>{
     setRole(res.data.res);
     setData(res.data)
    
    })
    .catch(err=>{
     showToastMessage('Error occured while loading data.', 'error')
    })
    
        
    }catch(err){
         showToastMessage('Error occured while loading data.', 'error')
        }
        
    }
   
         loadItem() 
  }, [id])
  const handleSubmit = async()=>{
	const roleid = document.getElementById('role').value
      await app.put(`/change-role/${id}/${roleid}/1/1`, {} ).then(res=>{
        if(res.data.err)showToastMessage(res.data.err, 'error')
  else showToastMessage('User role changed successfully', 'success')
      }).catch(err1=>{
         showToastMessage('User role Failed to change', 'error')
      })
  }
  

return (
     <div className='validateForm'>
      
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Change User Role ...</DialogTitle>
        <DialogContent>
          <DialogContentText>
          You are about to change this user role
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            id={name}
            label="Username"
            type="text"
            disabled
            fullWidth
            value={name}
            variant="standard"
           
          />
		
Role
          <CFormSelect name='role' id ='role'>
			{
				role.map((item)=>{
				return(<option value={item.id}>{item.name}</option>)	
				})
			}
			
		  </CFormSelect>
          
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          {valids? <Button onClick={handleSubmit} id="continue">Change Role</Button>:''}
          
        </DialogActions>
      </Dialog>
    </div>
  );
}
