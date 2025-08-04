import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import Menu from '@mui/material/Menu';
import { formatCurreny } from '../../components/formatCurrency';
import Back from '../../components/back';


const Diagnosis_test = () =>{
     const [diagnose, setDiagnose] = useState([])
     const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [value, setValue] = useState([])
     let { id } = useParams()
useEffect(()=>{
    if(!(permissions.indexOf("TEST_PRESCRIPTION") > -1)){
        navigate('/')
    }
 
    const diagnosis = async e =>{
        try{
        await app.get(`/diagnose/2/icpc/${state}/1/1/1/1/1`).then(res=>{
            setDiagnose(res.data)
           })
        }catch(err){

        }
    }
diagnosis()
}, [])


    return(
        <CCard>
             <ImageUl id={id} />
            <CCardBody>
                <DocsExample>
                    <CTable striped  style={{fontSize:10}}>
                        <CTableHead>
                            <CTableRow>
                                <CTableDataCell>Diagnosis</CTableDataCell>
                                <CTableDataCell>Certainty</CTableDataCell>
                                <CTableDataCell>Notes</CTableDataCell>
                                <CTableDataCell>CreatedBy</CTableDataCell>
                                <CTableDataCell>CreatedAt</CTableDataCell>
                                
                            </CTableRow>
                        </CTableHead>
                        <CTableBody>
                            {diagnose.length ===0?'': diagnose.map((item)=>(

                           
                            <CTableRow>
                                <CTableDataCell>{item.icpc2_disease.diagnosis}</CTableDataCell>
                                <CTableDataCell>{item.certainty
}</CTableDataCell>
                                <CTableDataCell>{item.notes}</CTableDataCell>
                                <CTableDataCell>{item.user.email}</CTableDataCell>
                                <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                            </CTableRow>
                             ))}
                        </CTableBody>
                    </CTable>
                </DocsExample>
            </CCardBody>
            <CCardFooter><Back /></CCardFooter>
        </CCard>
    )
}
export default Diagnosis_test