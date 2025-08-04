import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, CircularProgress, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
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
import { AiFillBell, AiFillLock, AiFillSmile, AiFillStar } from 'react-icons/ai';

const viewResultImaging = ()=>{
        const [loading, setLoading] = useState(false);
            const [canAdd, setcanAdd] = useState(false)
              const [options, setOptions] = React.useState([]);
             const state  = useLocation().state
            const {currentUser, permissions } = useContext(AuthContext);
            const navigate = useNavigate()
            const [userId, setUserId] = useState([]);
            const [userId1, setUserId1] = useState([]);
           const [value, setValue] = useState([])
           const [insurance, setInsurance] = useState([])
           const [ovalues, setOvalues] = useState('')
           const [amount, setAmount] = useState(0)
           const [datetime, setDatetime] = useState(0)
           let {id } = useParams()
           const [patient_insure_id, setpatient_insure_id ] = useState(0)
           const [inputs, setInputs] = useState({
     
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        }

        useEffect(()=>{
            if(state ===null){
                navigate('/')
            }
        const viewResult = async e =>{
            try{
             await app.get(`/viewResult/${state.id}`).then(async res=>{
                if(res.data === null){
                    navigate('/')
                }
                 setValue(res.data)
                 await app.get(`/prescribedimaging/${res.data.prescribed_investigation_id}`).then(async resp=>{
                    setOptions(resp.data)
                await app.get(`/user/get/0/${resp.data.investigation_verified_by}/1/0/0/0/0`).then(xp=>{
                    setUserId(xp.data)
                
                                })
                await app.get(`/user/get/0/${resp.data.investigation_approved_by}/1/0/0/0/0`).then(p=>{
                        setUserId1(p.data)
               
                                })

                         })

             })
            }catch(err){
                showToastMessage(err, 'error')
            }
        }
        viewResult()
        }, [])
  const goback =()=>{
    history.back();
  }
        return(
             <CCard>
                         <ImageUl id={state.pid} />
                        <CCardHeader>Investigation Result</CCardHeader>
                        <CCardBody>
                         <DocsExample>
                            <CRow>
                                <CCol xl={6}><AiFillLock />
                                    <label>Date</label>
                                    <CFormInput type='date' id='dates' value={moment(value?.date_created).format('YYYY-MM-DD')} onChange={handleChange} />
                                </CCol>
                                
                            </CRow>
                            <CRow>
                            <CCol xl={4}>
                                <AiFillBell />
                                <label>Patient ID</label>
                                <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillSmile />{options.patient?.hospital_id } - {options?.patient?.complete_name }</div>
                                </CCol>
                                <CCol xl={4}>
                                    <label>Investjgation</label>
                                     <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillBell />{options?.investigation?.name }</div>
                                </CCol>
                                <CCol xl={4}>
                                    <label>imaging </label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillStar />{options.imaging?.name }</div>
                                </CCol>
                               
                            </CRow>
                            <CRow>
                                <CCol xl={12}>
                                    <label>Result</label>
                                    <CFormTextarea rows={5} onChange={handleChange} name='result' value={value?.result} id='result' ></CFormTextarea>
                                </CCol>
                                
                            </CRow>
                            <CRow>
                                <CCol xl={12}>
                                    <label>Comment</label>
                                    <CFormTextarea value={value?.comments}></CFormTextarea>
                                </CCol>
                            </CRow>
                            <CRow>
                                <CCol xl={6}>
                                    <label>WrittenBy</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                        {value?.user?.surname}  {value?.user?.othername}
                                        </div>
                                </CCol>
                                <CCol xl={6}>
                                    <label>Date</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                    {moment(value?.createdAt).format('lll')}
                                        </div>
                                </CCol>
                            </CRow>

                            <CRow>
                                <CCol xl={6}>
                                    <label>VerifiedBy</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                    {userId?.surname}  {userId?.othername}
                                        </div>

                                </CCol>
                                <CCol xl={6}>
                                    <label>Date</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                        {moment(options?.investigation_verified_date).format('lll')}
                                        </div>
                                </CCol>
                            </CRow>

                            <CRow>
                                <CCol xl={6}>
                                    <label>ApprovedBy</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                    {userId1?.surname}  {userId1?.othername}
                                        </div>
                                </CCol>
                                <CCol xl={6}>
                                    <label>Date</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                       {moment(options?.investigation_approved_date).format('lll')}
                                    </div>
                                </CCol>
                            </CRow>

                           
                           
                         </DocsExample>
                        </CCardBody>
                        <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
                    </CCard>
        )

}
export default viewResultImaging