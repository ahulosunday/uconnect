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
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

const Listcomplaint= () =>{
    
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
        if(!(permissions.indexOf("VIEW_COMPLAINT") > -1)){
            navigate('/')
               }
           
        const load = async e =>{
            if(permissions.indexOf("ADD_COMPLAINT") > -1){
              setcanAdd(true) 
            }
            
            
            }
            const loadView = async e =>{
                if(state === null){
                    navigate('/')
                }
                else{
                    try{
                    await app.get(`/complaint/${state['id']}`).then(res=>{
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
                
              <DocsExample  add="LIST COMPLAINT">
                {canAdd ?  (state['status'] === 'Ended')? '': <Link to={'/complaint/add'} state={state}><Chip label="Create Complaint" size='small' color='primary' /></Link>:''}
              <CTable striped style={{fontSize:'12px'}}>
                <CTableHead>
                    <CTableRow>
                    <CTableHeaderCell>Date</CTableHeaderCell>
                        <CTableHeaderCell>Complaint</CTableHeaderCell>
                        <CTableHeaderCell>Notes</CTableHeaderCell>
                        <CTableHeaderCell>Frequency</CTableHeaderCell>
                        <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                        
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {
                      data.map((item)=>{
                            return(
                        <CTableRow>
                    <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                        <CTableDataCell>{item.complaint}</CTableDataCell>
                        <CTableDataCell>{item.notes}</CTableDataCell>
                        <CTableDataCell>{item.frequency}</CTableDataCell>
                        <CTableDataCell>{item.user.surname} {item.user.othername}</CTableDataCell>
                    </CTableRow>
                            )
                        })
                    }
                    
                </CTableBody>
              </CTable>

               </DocsExample>

                </CCardBody>
            </CCard>
        )
    }
    export default Listcomplaint