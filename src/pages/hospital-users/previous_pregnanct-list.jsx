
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
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import { FiEdit } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';

const Prev_list = () =>{
    
        const [data, setData] = useState([]);
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

    const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
    let { id } = useParams();
         
    useEffect( ()=>{
    if(!(permissions.indexOf("VIEW_PATIENT") > -1)){
    navigate('/')
       }
      
  const loadView = async e =>{
    try{
     await app.get(`/previous/pregnancy/${state['id']}`).then(res=>{
      setData(res.data)
     })
    }catch(err){
      showToastMessage(err, 'error')
    }
  }
  loadView()
  
    }, [permissions])

    const goback = () =>{
      history.back();
    }
        return (
          <CCard>
            <ImageUl id={state['id']} />
      <CCardHeader><Chip label='Back' onClick={goback} ></Chip></CCardHeader>    
    <CTable>
      
  
                  
               <CRow  >
             <CCol xs={12} style={{fontSize:'12px'}}>
            <CCard className="mb-12" >
              <CCardBody className='validateForm' style={{fontFamily:'cursive'}}>
               
                <DocsExample add='PREVIOUS PREGNANCY'> 
              {(state['status'] === 'Ended')? '':  <Link  to={'/previous/pregnancy/0'} state={state}><Chip size='small' label="Add New"></Chip></Link>}
<CTable striped style={{fontSize:'12px'}}>
  <CTableHead>
    <CTableRow>
      <CTableDataCell>year</CTableDataCell>
      <CTableDataCell>Delivery_place</CTableDataCell>
      <CTableDataCell>Maturity</CTableDataCell>
      <CTableDataCell>Duration</CTableDataCell>
      <CTableDataCell>Delivery_type</CTableDataCell>
      <CTableDataCell>Baby Sex</CTableDataCell>
      <CTableDataCell>Puerperium</CTableDataCell>
      <CTableDataCell>Baby_type</CTableDataCell>
      <CTableDataCell>Weight</CTableDataCell>
      <CTableDataCell>Fate</CTableDataCell>
      <CTableDataCell>Attendedby</CTableDataCell>
      <CTableDataCell></CTableDataCell>
    </CTableRow>
  </CTableHead>

  <CTableBody>
   {
    data.map((item)=>{
      return(
        <CTableRow>
        <CTableDataCell>{item.year}</CTableDataCell>
        <CTableDataCell>{item.delivery_place}</CTableDataCell>
        <CTableDataCell>{item.maturity}</CTableDataCell> 
        <CTableDataCell>{item.duration}</CTableDataCell>
        <CTableDataCell>{item.delivery_type}</CTableDataCell>
        <CTableDataCell>{item.sex}</CTableDataCell>
        <CTableDataCell>{item.puerperium}</CTableDataCell>
        <CTableDataCell>{item.baby_type}</CTableDataCell>
        <CTableDataCell>{item.weight}</CTableDataCell>
        <CTableDataCell>{item.fate}</CTableDataCell>
        <CTableDataCell>{item.user.surname} {item.user.othername}</CTableDataCell>
        <CTableDataCell><Link to={'/previous/pregnancy/'+ item.id} state={state}><FiEdit style={{cursor:'pointer'}} /></Link> </CTableDataCell>
      </CTableRow>
      )
    })
   }
  </CTableBody>
</CTable>
                </DocsExample>
                </CCardBody>
                <CCardFooter></CCardFooter>
                </CCard>
                </CCol></CRow>
                </CTable>
                </CCard>
        )
    }
export default Prev_list
