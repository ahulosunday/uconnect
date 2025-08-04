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
import { AiFillBell } from 'react-icons/ai';
import Back from '../../components/back';

const viewResult = ()=>{
     const [sample, setSample] = useState([])
        const [loading, setLoading] = useState(false);
            const [canAdd, setcanAdd] = useState(false)
              const [options, setOptions] = React.useState([]);
               const [testPres, setTestPres] = useState([])
               const [open , setOpen] = useState(false)
            const [userId, setUserId] = useState([])
            const [userId1, setUserId1] = useState([])
            const [userId2, setUserId2] = useState([])
            const [patient, setPatient] = useState([])
             const state  = useLocation().state
            const {currentUser, permissions } = useContext(AuthContext);
            const navigate = useNavigate()
           const [filter, setFilter] = useState('p')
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
        if(state === null){
            navigate('/')
        }

        const approved = async e =>{
            try{
            await app.get(`/ap/view/${state.id}`).then( async resp=>{
                 
                setValue(resp.data)

            await app.get(`/prescribedtest/${resp.data.prescribed_test_id}`).then(async res=>{
                setOptions(res.data)
                await app.get(`/tests/presciption/${res.data.test_prescription_id}`).then(async o=>{
                    setTestPres(o.data)
                await app.get(`/user/get/0/${o.data.sample_received_by}/1/0/0/0/0`).then(xp=>{
                    setUserId(xp.data)

                })
                await app.get(`/user/get/0/${o.data.test_approved_by}/1/0/0/0/0`).then(x=>{
                    setUserId1(x.data)

                })
                await app.get(`/user/get/0/${o.data.test_verified_by}/1/0/0/0/0`).then(p=>{
                    setUserId2(p.data)

                })
                })
                //showToastMessage(res.data.msg, 'success')
            })


            
                //showToastMessage(res.data.msg, 'success')
            })
        }catch(err){
            showToastMessage(err, 'error')
        }
    }


                approved()
     
    }, [])

 return(
        <CCard>
             <ImageUl id={state?.pid} />
            <CCardHeader>Test Result</CCardHeader>
            <CCardBody>
             <DocsExample>
                 <CRow>
                                    <CCol xl={5}>
                                    Test:
                                        <div style={{backgroundColor:'white', fontSize:'20px', fontWeight:'bold'}}>
                                        <AiFillBell /> {options.test?.name} 
                                     </div>
                                     </CCol>
                                     <CCol xl={3}>
                                     Sample Type:
                                     <div style={{backgroundColor:'white', fontSize:'20px', fontWeight:'bold'}}>
                                        {options.test_sample?.name  }
                                     </div>
                                
                                    </CCol>
                                    <CCol xl={4}>
                                        <label> Assession Number:</label>
                                        <div style={{backgroundColor:'white', fontSize:'20px', fontWeight:'bold'}}>{testPres.accession_number}</div>
                                    </CCol>
                                </CRow>
                <CRow>
                    <CCol xl={6}>
                        <label> Date</label>
                        <CFormInput type='date' id='dates' value={moment(value?.date_created).format('YYYY-MM-DD')} onChange={handleChange} />
                    </CCol>
                    <CCol xl={6}>
                        <label>Is_Abnormal</label>
                        <CFormSelect name='is_abnormal' 
                        value={value?.is_abnormal} id='is_abnormal' onChange={handleChange}>
                            <option value={1}>Normal</option>
                            <option value={0}>Abnormal</option>
                        </CFormSelect>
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
                        <label>Status</label>
                        <CFormInput value={value?.status} id='result' />
                    </CCol>
                    
                </CRow>
                
                <CRow>
                 <CCol xl={12}>
                        <label>Comments</label>
                        <CFormTextarea name='comment' value={value?.comments} 
                         id='comment' ></CFormTextarea>
                    </CCol>
                </CRow>
                <CRow>
                  
                    <CCol xl={6}>
                        <label>Sample Collected By:</label>
                       
                        <CFormInput value={userId?.surname + ' ' + userId?.othername}  />
                    </CCol>
                    <CCol xl={6}>
                        <label>Date Sample Collected:</label>
                       
                        <CFormInput value={moment(testPres.date_sample_received).format('LLLL')}  />
                    </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Test_verified_by</label>
                            <CFormInput value={userId1?.surname + ' ' + userId1?.othername} />
                        </CCol>
                        <CCol xl={6}>
                          <label>Test_verified_date</label>
                          <CFormInput value={moment(testPres?.test_verified_date).format('LLLL')} />
                        </CCol>
                        </CRow>
                        <CRow>
                            <CCol xl={6}>
                                <label>Test_approved_by</label>
                                <CFormInput value={userId2?.surname + ' ' + userId2?.othername} />
                            </CCol>
                            <CCol xl={6}>
                                <label>Test_approved_date</label>
                                <CFormInput value={moment(testPres?.test_approved_date).format('LLLL')} />
                            </CCol>
                            </CRow>
                            <CRow>
                            <CCol xl={6}>
                        <label>Attended By</label>
                        <CFormInput value={value?.user?.surname + ' ' + value?.user?.othername} id='result' />
                    </CCol>
                    <CCol xl={6}>
                        <label>Upated Date</label>
                        <CFormInput value={moment(value?.updatedAt).format('llll')} id='result' />
                    </CCol>
                    
                </CRow>
                </DocsExample>
            </CCardBody>
            <CCardFooter><Back /></CCardFooter>
        </CCard>

    )
}
export default viewResult