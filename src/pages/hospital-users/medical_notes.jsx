import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableFoot, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

const Medical_notes = () =>{
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [canAdd, setcanAdd]= useState(false)
           const [submit, setSubmit] = useState('')
           const [title, setTitle] = useState('')
           const [disabled, setdisabled] = useState(false)
           const [open , setOpen] = useState(false)
           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
        const handleClickOpen = () => {
    
            setOpen(true);
          };
         
          const handleClose = () => {
            setOpen(false);
          };
         
       useEffect(()=>{
           if(!(permissions.indexOf("VIEW_PATIENT") > -1)){
               navigate('/')
                  }
                
               setSubmit('Save')
               setTitle('New Clinical Notes')
               const viewByVisit = async e =>{
                 try{
                await app.get(`/clinical_note/1/${state['id']}/1/2`)
                .then(res=>{

                if(res.data.length === 0){

                }else{
                    setData(res.data)
                }
                }).catch(err=>{

                })

                }catch(err){
                    showToastMessage(err, 'error')

                }
               }
               viewByVisit()
            }, [])

    const handleSubmit = async e =>{
        try{
     inputs.patient_id = state['id']
     inputs.visit_id = state['visit_id']
     inputs.ante_natal_id =  state['visit_id']
     await app.post('/clinical_note/', inputs).then(res=>{
      showToastMessage('Transaction completed with status: ' + res.statusText, 'success')
      navigate('/medical-note/add', {state:state})
     }).catch(errr=>{

     })
        }catch(err){

        }
    }
const goback = () =>{
    history.back();
}
    return(
    <CCard>
        
    <ImageUl id={state['id']} />

<CCardHeader><Chip label='Back' onClick={goback} ></Chip></CCardHeader>        
<DocsExample add='Clinical Notes'>
    {state.status === 'Ended'?'':
    <Link onClick={handleClickOpen} state={state}>
          <Chip size='small' style={{cursor:'pointer'}} label='Add New' ></Chip></Link>}
          <br></br>
    <CTable striped style={{fontSize:'12px', overflow:'auto'}}>
        <CTableHead>
            <CTableRow>
                <CTableDataCell>Date</CTableDataCell>
                <CTableDataCell>VisitID</CTableDataCell>
                <CTableDataCell>Notes</CTableDataCell>
                
            </CTableRow>
        </CTableHead>
        <CTableBody>
            {
                data.map((item)=>{
                    return(
            <CTableRow>
                <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                <CTableDataCell>{state['visit_id']}</CTableDataCell>
                <CTableDataCell>{item.notes}</CTableDataCell>
            </CTableRow>
                    )
                })
            }
        
        </CTableBody>
        <CTableFoot></CTableFoot>
    </CTable>
</DocsExample>

<Dialog open={open} onClose={handleClose}>
            <DialogTitle>Clinical Notes</DialogTitle>
            <DialogContent> 
<CCard xl={6}>
         
    <CCardHeader style={{backgroundColor:'aliceblue', color:'black', fontFamily:'cursive'}}>  {title}  </CCardHeader>
   
    <CCardBody>
        <CRow>
            
            <CCol xl={12}><CFormTextarea rows={5} name='notes' value={inputs.notes} onChange={handleChange} label='Notes' ></CFormTextarea></CCol>
        </CRow>
        
        <br />
        { (permissions.indexOf("ADD_TRIAGE")) > -1? 
                                           <Stack direction="row" spacing={1}> <LoadingButton size="small"
                                            endIcon={<SendIcon />}
                                            loading={loading}
                                            loadingPosition="end"
                                            variant="contained"
                                            disabled={disabled}
                                            onClick={handleSubmit}
                                          >
                                            <span>{submit}</span>
                                          </LoadingButton>
                                         
                                         </Stack> : '' 
                                         }
    </CCardBody>
</CCard>
</DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
             
            </DialogActions>
          </Dialog>

</CCard>
    )
}
export default Medical_notes