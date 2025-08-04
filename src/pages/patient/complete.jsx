import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import { DocsExample } from '../../components';
import TextField from '@mui/material/TextField';
import { Alert, Button, Chip, Stack, Typography } from '@mui/material';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Autocomplete from '@mui/material/Autocomplete';
import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";
import { CButton, CCard, CCardBody, CCardFooter, CCardText, CCol, CContainer, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import app from '../../helpers/axiosConfig';
import LoadingButton from '@mui/lab/LoadingButton';
import Goback from '../../components/goback';
import { AuthContext } from '../../context/authContext';
import { useLocation, useNavigate } from 'react-router-dom';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from '../../components/toast';
import 'react-phone-number-input/style.css'
import {Buffer} from 'buffer';
import moment from 'moment'
import baseURLStatic from '../../helpers/imageUrl';


export default function Complete() {
    const [loading, setLoading]= React.useState(false)
    const {currentUser, permissions } = React.useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
   
    const [ inputs, setInputs ] = React.useState({
       staff_id: currentUser?.id, department: currentUser?.department,
       
    })

  React.useEffect(()=>{
    if(!(permissions.indexOf("ADD_PATIENT") > -1) || state === null){
      navigate('/')
  }
    
  }, [permissions])

const next = ()=>{
  navigate('/patients/go/1')
}
const home = ()=>{
  navigate('/patient/')
}
//====================================
  
 return (
  <CCol xl={6}>
    <CCard style={{borderColor:'green'}}>
      <CCardBody>
      <p style={{fontSize:25}}> Registration completed 
        <br />
        Name: {state.complete_name}
        <br />
        Hospital ID: <em style={{color:'green'}}>{state.hospital_id} </em></p> 
      <Button onClick={next}>Next</Button>
      <Button onClick={home}>Close</Button>
      </CCardBody>
    </CCard>
    </CCol>
  );
}