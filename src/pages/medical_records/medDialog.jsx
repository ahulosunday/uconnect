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


const MedDialogs=(prop)=>{
    const [patient, setPatient] = useState([]);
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
    const loadPatient = async e =>{
        try{
    await app.get(`/sorting/all/${inputs.name}/`)
    .then(res =>{
     setPatient(res.data);
     
     })
    .catch(err=>{
 //showToastMessage('Error occured while loading antenatals' + err, 'error')
    })
}
catch(errs){

}
    
}
loadPatient();
 }, [inputs])

 const handleChange = async e =>{
    setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    
}
 const handleSubmit = async e =>{
    try{
    var ids = document.getElementById('ids').value;
    if(ids === ''){
        showToastMessage('No item selected, please select patient and try again')
    }
    else{
        const id = ids.split(' ')[0]
        
        if(id === '' && id === null){
            showToastMessage('No item selected, please select patient and try again')
        }
        else { 
        
            await app.get(`/patient/${id}`)
                  .then(res=>{
                    if(res.data.patient_status === 'Inpatient'){
                        navigate('/medpage/',{state: {id: res.data.id, type: res.data.patient_type, name: res.data.complete_name, hospital_id: res.data.hospital_id, age: res.data.date_of_birth  }})
                        
                    }
                    else{
                    showToastMessage('Please select/enter Inpatient ...', 'error');
                        return false; 
        }
    })
                
                  .catch(err=>{
                  showToastMessage('Unable to load data, reasons: Invalid user found', 'error')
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
            <DialogTitle>Enter the Patient name</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Please select the patient name:
              </DialogContentText>
            
            <input type="text" list="id" id="ids" name='name' onChange={handleChange} 
             style={{width: '100%', borderTop:'none'}} />
    <datalist id="id">
    {patient.map((item)=>(
    <option width ={100} key={item.id} id={item.id} value={item.id + ' ' +item.hospital_id + ' '+ item.firstname + ' ' + item.lastname } />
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
export default MedDialogs