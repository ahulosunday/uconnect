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

const Allergies= () =>{
    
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
        if(!(permissions.indexOf("VIEW_ALLERGY") > -1)){
            navigate('/')
               }
        const load = async e =>{
            if(permissions.indexOf("ADD_ALLERGY") > -1){
              setcanAdd(true) 
            }
            
            
            }
            const loadView = async e =>{
                if(state === null){
                    navigate('/')
                }
                else{
                    try{
                    await app.get(`/allergies/${state['id']}`).then(res=>{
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
   const goback = ()=>{
    history.back();
   }


        return(
            <CCard>
                <ImageUl id={state['id']} />
                <CCardBody>
              <DocsExample  add="LIST ALLERGIES">
                {canAdd ? (state['status'] === 'Ended')? '':  <Link to={'/allergies/add/0'} state={state}><Chip label="allergies" size='small' color='primary' /></Link>:''}
              <CTable striped  style={{fontSize:'12px'}}>
                <CTableHead>
                    <CTableRow>
                    <CTableHeaderCell>Date</CTableHeaderCell>
                        <CTableHeaderCell>Allergy type</CTableHeaderCell>
                        <CTableHeaderCell>Allergen</CTableHeaderCell>
                        <CTableHeaderCell>Reaction</CTableHeaderCell>
                        <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                        <CTableHeaderCell></CTableHeaderCell>
                        
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {
                      data.map((item)=>{
                            return(
                        <CTableRow>
                    <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                        <CTableDataCell>{item.notes}</CTableDataCell>
                        <CTableDataCell>{item.allergen}</CTableDataCell>
                        <CTableDataCell>{item.comment}</CTableDataCell>
                        <CTableDataCell>{item.user.surname} {item.user.othername}</CTableDataCell>
                        <CTableDataCell>
                            {(permissions.indexOf("EDIT_ALLERGY") > -1) ?
                            <Link to={'/allergies/add/' + item.id} state={state}><Chip size='small' label='Edit' color='info' ></Chip></Link>: ''}</CTableDataCell>
                    </CTableRow>
                            )
                        })
                    }
                    
                </CTableBody>
              </CTable>

               </DocsExample>

                </CCardBody>
                <CCardFooter><Chip label='Back' onClick={goback}></Chip></CCardFooter>
            </CCard>
        )
    }
    export default Allergies