import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Chip, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
import { BsPencil } from 'react-icons/bs';
import Loadings from '../../components/loading';


const Alert = ()=>{
     const [data, setData] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(true)

    useEffect(()=>{
     if(!currentUser){
        navigate('/')
     }
     if(state?.status === 'Ended'){
        setcanAdd(false)
     }

     const alertview = async e =>{
        try{
       await app.get(`/alert/${state?.id}`).then(res=>{
        setData(res.data)
       })
        }catch(err){

        }
     }
     alertview();
    }, [])
    const goback =()=>{
        history.back();
    }
    const Inactive = async (value, e)=>{
    await app.put(`/alert`, {id: value}).then(res=>{
        showToastMessage('Alert deactivated successfully','success')
    })
    }
    const handleSubmit = async e =>{
        try{
        setLoading(true)
      const alert = document.getElementById('alert').value;
      await app.post('/alert/', {alert: alert, patient_id: state?.id, staff_id: currentUser?.id}).then(res=>{
        showToastMessage('Done', 'success')
        window.location.reload();
        setLoading(false)
      })
    }catch(err){
        setLoading(false)
        showToastMessage('Error occured ...','error')
    }
    }
    return(
        <CCard>
            <ImageUl id={state?.id} />
            <CCardBody>
                <DocsExample add='Add new alert'>
                <Typography>
                    <CFormInput label='Alert' name='alert' id='alert' />
                    <br></br>
                    {canAdd?
                    <Stack direction="row" spacing={1}> <LoadingButton size="small"
                           endIcon={<SendIcon />}
                           loading={loading}
                           loadingPosition="end"
                           variant="contained"
                           onClick={handleSubmit}
                         >
                           <span>Save</span>
                         </LoadingButton>
                        
                        </Stack>
:''}
                </Typography>
                </DocsExample>
            <DocsExample add='Alert List'>
                <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell>Alert</CTableHeaderCell>
                            <CTableHeaderCell>AddedBy</CTableHeaderCell>
                            <CTableHeaderCell>Status</CTableHeaderCell>
                            <CTableHeaderCell>CreatedAt</CTableHeaderCell>
                            <CTableHeaderCell></CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        <Loadings loading={loading} /> 
                        {data.length ===0? '': data.map((item)=>(
                        <CTableRow>
                            <CTableDataCell>{item?.alert}</CTableDataCell>
                            <CTableDataCell>{item?.user?.email}</CTableDataCell>
                            <CTableDataCell>{item.status}</CTableDataCell>
                            <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                            {item.status ==='Active'?
                        <CTableDataCell><BsPencil size={15} onClick={e=>{Inactive(item.id)}} style={{cursor:'pointer'}} /></CTableDataCell>:<CTableDataCell></CTableDataCell>    
                        }
                        </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
            </DocsExample>
            </CCardBody>
            <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
        </CCard>
    )
}
export default Alert