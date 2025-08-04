
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useNavigate, useLocation } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import app from '../../helpers/axiosConfig'
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from "../../components/toast";
import {Alert, Stack } from "@mui/material";
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from "../../components/validateForm";
import formatDate from "../../components/formatDate";
import { formatCurreny } from "../../components/formatCurrency";
import moment from "moment";

const LoadEwallet = ()=>{
    const [ err, setError] = useState('')
    const [user, setUser] = useState([])
    const {currentUser, permissions } = useContext(AuthContext);
     const [loading, setLoading] = useState(false);
    const navigate = useNavigate()
    const state = useLocation().state
    const [bank, setBank] = useState([])
    const [ewallet, setEwallet] = useState(0)
    const [ inputs, setInputs ] = useState({
       customer_id: state,
       uid: currentUser?.id,
       amt: 0,
       narration: "",
       vdate: formatDate(new Date()), tablename:'Patients', tableid:state, mode:'', bank: ''     
    })
 useEffect(()=>{
if(!(permissions.indexOf("MAKE_REFUND") > -1) || !state ){
    navigate('/')
}

const getAmount = async() =>{
    try{
        await app.get(`/ewallet/customer/1/${state}/`).then(res=>{
setEwallet(res.data)
        }).catch(err=>{
          
        })
    }
    catch(err){

    }
  }
getAmount();
 }, [])


 return(

    <>
    {ewallet}
    </>
 )

}