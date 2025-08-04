
import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardContent, CardHeader, Chip, CircularProgress, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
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
import CardBody from 'rsuite/esm/Card/CardBody';
import { AiFillEye } from 'react-icons/ai';


const HistoryInvestigation =  ()=>{

   const [loading, setLoading] = useState(false);
  const [investigation, setInvestigation] = useState([])
  const [options, setOptions] = React.useState([]);
    const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [value, setValue] = useState([])
      let {id } = useParams()
       const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

    useEffect(()=>{
       const history = async e =>{
        try{
            await app.get(`/viewAllResult/${state}`).then(res=>{
                setInvestigation(res.data)
            })

        }catch(err){

        }
       }

       history();
    }, [state])

    const viewReult = async(value, e)=>{
      try{
      navigate('/viewresultimaging/',{state: {id: value, pid: state}})
      }catch(err){
        showToastMessage(err, 'error')
      }
    }
   const goback = ()=>{
    history.back();
   }
    return(
        <Card>
            <CardContent>
                <ImageUl id={state} />
            </CardContent>
            <CardBody>
                <DocsExample add='Investigation'>
             <CTable striped responsive style={{fontSize:'12px'}}>
              <CTableHead>
                <CTableRow>
                <CTableHeaderCell>Date_Created</CTableHeaderCell>
                <CTableHeaderCell>Investigation_Category</CTableHeaderCell>
                <CTableHeaderCell>Patient_Name</CTableHeaderCell>
                <CTableHeaderCell>Edited_By</CTableHeaderCell>
                <CTableHeaderCell></CTableHeaderCell>
                </CTableRow>
              </CTableHead>
               <CTableBody>
              { investigation.map((item)=>(
                 <CTableRow>
                 <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                 <CTableDataCell>{item?.prescribed_investigation?.investigation_type}
</CTableDataCell>
                 <CTableDataCell>{item?.patient?.complete_name}</CTableDataCell>
                 <CTableDataCell>{item?.user?.email}</CTableDataCell>
                 <CTableDataCell><AiFillEye size={20} style={{cursor:'pointer'}} onClick={(e)=>{viewReult(item.id)}} /></CTableDataCell>
                </CTableRow>
              ))}
             
                
              </CTableBody>
            </CTable>
                </DocsExample>
          
            </CardBody>
        <Link onClick={goback} >Back</Link>
        </Card>
    )
}
export default HistoryInvestigation