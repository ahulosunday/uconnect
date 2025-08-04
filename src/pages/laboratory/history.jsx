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
import { AiFillEye, AiFillLock, AiFillMoneyCollect, AiTwotoneStar } from 'react-icons/ai';
import Back from '../../components/back';
import CardBody from 'rsuite/esm/Card/CardBody';


const HistoryTest = ()=>{
     
           const [loading, setLoading] = useState(false);
           const [test, setTest] = useState([])
             const [options, setOptions] = React.useState([]);
              const [open , setOpen] = useState(false)
           const [patient, setPatient] = useState([])
            const state  = useLocation().state
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
          
useEffect(()=>{
   const historyTest = async e =>{
    try{
        await app.get(`/test/0/result/xyz/${state}`).then(res=>{
            setTest(res.data)
        })

    }
    catch(err){

    }
   }
   historyTest();
}, [state]);

  const viewReult = async(value, e)=>{
    try{
    navigate('/view/result/', {state: {id: value, pid: state}})
    }catch(err){
      showToastMessage(err, 'error')
    }
  }
  
    const goback= ()=>{
        history.back();
    } 

          return(<Card>
             <ImageUl id={state} />
              <CardBody>
                <DocsExample add='Test History'>
                    <CTable striped responsive style={{fontSize:'12px'}}>
                        <CTableHead>
                            <CTableRow>
                                <CTableHeaderCell>Date_created</CTableHeaderCell>
                                 <CTableHeaderCell>Comments</CTableHeaderCell>
                                  <CTableHeaderCell>Patient_name</CTableHeaderCell>
                                   <CTableHeaderCell>Created_by</CTableHeaderCell>
                                    <CTableHeaderCell></CTableHeaderCell>
                            </CTableRow>
                        </CTableHead>
                        <CTableBody>
                            {test.map((item)=>(
                            <CTableRow key={item.id}>
                                <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                                <CTableDataCell>{item.comments}</CTableDataCell>
                                <CTableDataCell>{item.patient?.complete_name}</CTableDataCell>
                                <CTableDataCell>{item.user?.email}</CTableDataCell>
                                <CTableDataCell><AiFillEye onClick={ e =>{viewReult(item.id)}}  size={20} style={{cursor:'pointer'}}/></CTableDataCell>
                            </CTableRow>
                            ))}
                        </CTableBody>
                    </CTable>
                </DocsExample>
                <Link onClick={goback}>Back</Link>
              </CardBody>
          </Card>)
}
export default HistoryTest