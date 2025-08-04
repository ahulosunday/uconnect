import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import Chip from '@mui/material/Chip';
import ImageUl from '../../components/staticImage';


const viewOne = ()=>{
    const [data, setData] = useState([])
        const [loading, setLoading]= useState(false)
              const {currentUser, permissions } = useContext(AuthContext);
              const navigate = useNavigate()
              const state  = useLocation().state
              const [patient, setPatient] = useState([])
              const [visit, setVisit] = useState([])
              const [staff, setStaff] = useState([])
              
               let { id } = useParams();

      useEffect(()=>{
        
            if(!(permissions.indexOf("VIEW_TRIAGE") > -1)){
         navigate('/')
            }
        const viewOne = async  e =>{
            try{     
            await app.get(`/triages/1/view/${state}/`).then(res=>{
                setData(res.data[0])
                setPatient(res.data[0].patient)
                setVisit(res.data[0].visit)
                setStaff(res.data[0].user)
            }).catch(err=>{

            })
            }catch(err){

            }
        }
        viewOne()
      }, [])
 const back = e =>{
    history.back()
 }
    return (


        <CCard>
            <ImageUl id={id} />
            <CCardBody>
              <CTable striped style={{border: 'solid 1px'}}>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Arrival Time</CTableDataCell>
                    <CTableDataCell>{moment(data.arrival_time).format('llll')}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Mode of Arrival</CTableDataCell>
                    <CTableDataCell>{data.mode_of_arrival}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Weight</CTableDataCell>
                    <CTableDataCell>{data.weight}KG</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>height</CTableDataCell>
                    <CTableDataCell>{data.height} m</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>BMI</CTableDataCell>
                    <CTableDataCell>{data.bmi} (KG/m<sup>2</sup>)</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>SpO2</CTableDataCell>
                    <CTableDataCell>{data.spo2}  %</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>RVS</CTableDataCell>
                    <CTableDataCell>{data.rvs}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Pulse</CTableDataCell>
                    <CTableDataCell>{data.pulse}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Respiration</CTableDataCell>
                    <CTableDataCell>{data.respiration} /min</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Systolic</CTableDataCell>
                    <CTableDataCell>{data.systolic}  BP</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Diastolic</CTableDataCell>
                    <CTableDataCell>{data.diastolic} BF</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Temperature</CTableDataCell>
                    <CTableDataCell>{data.temperature}<sup>o</sup>C</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Heart Rate</CTableDataCell>
                    <CTableDataCell>{data.heart_rate} BPF</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>MUAC</CTableDataCell>
                    <CTableDataCell>{data.muac}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Comment</CTableDataCell>
                    <CTableDataCell>{data.comment}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>AttendedBy</CTableDataCell>
                    <CTableDataCell>{staff.surname} {staff.othername}</CTableDataCell>
                </CTableRow>
                <CTableRow style={{border: 'solid 1px'}}>
                    <CTableDataCell>Created On:</CTableDataCell>
                    <CTableDataCell>{moment(data.createdAt).format('llll')}</CTableDataCell>
                </CTableRow>

              </CTable>
              <Link onClick={back} >Back</Link>
            </CCardBody>
        </CCard>
    )

}
export default viewOne