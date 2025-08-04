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
import Back from '../../components/back';
const Physical_exam= () =>{
    
        const [data, setData] = useState([]);
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [canAdd, setcanAdd]= useState(false)
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

    useEffect(()=>{
        if(!(permissions.indexOf("VIEW_PHYSICAL_EXAM") > -1)){
            navigate('/')
               }

        const load = async e =>{
            if(permissions.indexOf("ADD_PHYSICAL_EXAM") > -1){
              setcanAdd(true) 
            }
            
            
            }
            const loadView = async e =>{
                if(state === null){
                    navigate('/')
                }
                else{
                    try{
                    await app.get(`/physical-examination/${state['id']}`).then(res=>{
                      setData(res.data)
                    }).catch(err=>{
                    
                    })
                }catch(err){
    
                }
                }
            }
            load()
            loadView()
    }, [state])



        return(
            <CCard>
                <ImageUl id={state['id']} />
                <CCardBody>
              <DocsExample  add="Physical Examination">
                {canAdd ? (state['status'] === 'Ended')? '' : <Link to={'/physical/add/0'} state={state}><Chip label="Physical Examiniation" size='small' color='primary' /></Link>:''}
              <CTable striped style={{fontSize:'12px'}}>
                <CTableHead>
                    <CTableRow>
                    <CTableHeaderCell>Date</CTableHeaderCell>
                        <CTableHeaderCell>Physical Appearance</CTableHeaderCell>
                        <CTableHeaderCell>H.E.E.N.T</CTableHeaderCell>
                        <CTableHeaderCell>Cardiovascular</CTableHeaderCell>
                        <CTableHeaderCell>Respiration</CTableHeaderCell>
                        <CTableHeaderCell>Gestrointestinal</CTableHeaderCell>
                        <CTableHeaderCell>Gynecology</CTableHeaderCell>
                        <CTableHeaderCell>Musculoskeleton</CTableHeaderCell>
                        <CTableHeaderCell>Neurological</CTableHeaderCell>
                        <CTableHeaderCell>Skin</CTableHeaderCell>
                        <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                        <CTableHeaderCell></CTableHeaderCell>
                        
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {
                      data.map((item)=>{
                            return(
                        <CTableRow>
                    <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                        <CTableDataCell>{item.appearance}</CTableDataCell>
                        <CTableDataCell>{item.heent}</CTableDataCell>
                        <CTableDataCell>{item.cardiavascular}</CTableDataCell>
                        <CTableDataCell>{item.respiration}</CTableDataCell>
                        <CTableDataCell>{item.gestrointestinal}</CTableDataCell>
                        <CTableDataCell>{item.gynecology}</CTableDataCell>
                        <CTableDataCell>{item.musculoskeleton}</CTableDataCell>
                        <CTableDataCell>{item.neurological}</CTableDataCell>
                        <CTableDataCell>{item.skin}</CTableDataCell>
                        <CTableDataCell>{item.user.surname} {item.user.othername}</CTableDataCell>
                        <CTableDataCell>
                            {(permissions.indexOf("EDIT_PHYSICAL_EXAM") > -1) ?
                            <Link to={'/physical/add/' + item.id} state={state}><Chip size='small' label='Edit' color='secondary' ></Chip></Link>: ''}</CTableDataCell>
                    </CTableRow>
                            )
                        })
                    }
                    
                </CTableBody>
              </CTable>

               </DocsExample>

                </CCardBody>
                <CCardFooter><Back  /></CCardFooter>
                
            </CCard>
        )
    }
    export default Physical_exam
/**
 
  
 router.post('/physical-examination', requireJsonContent, physical_exam.addphysical_exam)
 router.put('/physical-examination/', requireJsonContent, physical_exam.updatephysical_exam)
 router.delete('/physical-examination/', requireJsonContent, physical_exam.deletephysical_exam)
 router.get('/physical-examination/:patient_id', physical_exam.getAll)
 router.get('/physical-examination/one/:id', physical_exam.getOne) 
 */