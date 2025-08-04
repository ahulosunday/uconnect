import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardSubtitle, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment'
import { BsPencil } from 'react-icons/bs';


const ViewRequest = () =>{
    const [inv, setInv] =useState([])
        const [drug, setDrug] = useState([])
        const [lookups, setLookups] = useState([])
        const [lookup, setLookup] = useState([])
        const [look, setLook] = useState([])
        const [user_id, setUser_id] = useState('')
        
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [canAdd, setcanAdd]= useState(false)
        
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id, 
        })

   useEffect(()=>{
      
    const findAll = async e =>{
    await app.get(`/request/`).then(async res=>{
    setLookups(res.data)
    await app.get(`/user/get/0/${res.data.processed_by}/1/0/0/0/0`).then(resp=>{
     setUser_id(resp?.data?.email)
    })

    })
}
findAll();
const findAllDecline = async e =>{
    await app.get(`/getAllDeclined/`).then(async res=>{
    setLook(res.data)
    await app.get(`/user/get/0/${res.data.processed_by}/1/0/0/0/0`).then(resp=>{
     setUser_id(resp?.data?.email)
    })

    })
}
findAllDecline();
const findAllGranted = async e =>{
    await app.get(`/getAllGranted/`).then(async res=>{
    setLookup(res.data)
    await app.get(`/user/get/0/${res.data.processed_by}/1/0/0/0/0`).then(resp=>{
     setUser_id(resp?.data?.email)
    })

    })
}
findAllGranted();
   }, [])

    return(
        <CCard>
            <CCardHeader color='primary'>List of requested items</CCardHeader>
            <CCardBody>
                <DocsExample add='Pending Request'>
                <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                    <CTableHead>
                        <CTableRow>
                             <CTableHeaderCell></CTableHeaderCell>
                             <CTableHeaderCell>Request_Inventory</CTableHeaderCell>
                            <CTableHeaderCell>Requested_Drug</CTableHeaderCell>
                            <CTableHeaderCell>Requested_By</CTableHeaderCell>
                            <CTableHeaderCell>Processed_By</CTableHeaderCell>
                            <CTableHeaderCell>Quantity</CTableHeaderCell>
                            <CTableHeaderCell>Status</CTableHeaderCell>
                            <CTableHeaderCell>Date_processed</CTableHeaderCell>
                            <CTableHeaderCell>Created_At</CTableHeaderCell>
                            <CTableHeaderCell>Updated_At</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {lookups.length ===0? '': lookups.map((item)=>(
                        <CTableRow>
                            <CTableDataCell><Link to={'/RequestResponse/'} state={{id: item.id}}><BsPencil /></Link></CTableDataCell>
                             <CTableDataCell>{item?.inventory?.name}</CTableDataCell>
                            <CTableDataCell>{item?.drug?.name}</CTableDataCell>
                            <CTableDataCell>{item?.user?.email}</CTableDataCell>
                            <CTableDataCell>{user_id}</CTableDataCell>
                            <CTableDataCell>{item?.quantity}</CTableDataCell>
                            <CTableDataCell>{item?.status}</CTableDataCell>
                              <CTableDataCell>{item.date_processed}</CTableDataCell>
                            <CTableDataCell>{moment(item?.createdAt).format('lll')}</CTableDataCell>
                            <CTableDataCell>{moment(item?.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
                </DocsExample>
                <DocsExample add='Declined Request'>
                <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                    <CTableHead>
                        <CTableRow>
                             
                             <CTableHeaderCell>Request_Inventory</CTableHeaderCell>
                            <CTableHeaderCell>Requested_Drug</CTableHeaderCell>
                            <CTableHeaderCell>Requested_By</CTableHeaderCell>
                            <CTableHeaderCell>Processed_By</CTableHeaderCell>
                            <CTableHeaderCell>Quantity</CTableHeaderCell>
                            <CTableHeaderCell>Status</CTableHeaderCell>
                            <CTableHeaderCell>Date_processed</CTableHeaderCell>
                            <CTableHeaderCell>Created_At</CTableHeaderCell>
                            <CTableHeaderCell>Updated_At</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {look.length ===0? '': look.map((item)=>(
                        <CTableRow>
                            
                             <CTableDataCell>{item?.inventory?.name}</CTableDataCell>
                            <CTableDataCell>{item?.drug?.name}</CTableDataCell>
                            <CTableDataCell>{item?.user?.email}</CTableDataCell>
                            <CTableDataCell>{user_id}</CTableDataCell>
                            <CTableDataCell>{item?.quantity}</CTableDataCell>
                            <CTableDataCell>{item?.status}</CTableDataCell>
                              <CTableDataCell>{item.date_processed}</CTableDataCell>
                            <CTableDataCell>{moment(item?.createdAt).format('lll')}</CTableDataCell>
                            <CTableDataCell>{moment(item?.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
                </DocsExample>
                <DocsExample add='Granted Request'>
                <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                    <CTableHead>
                        <CTableRow>
                            
                             <CTableHeaderCell>Request_Inventory</CTableHeaderCell>
                            <CTableHeaderCell>Requested_Drug</CTableHeaderCell>
                            <CTableHeaderCell>Requested_By</CTableHeaderCell>
                            <CTableHeaderCell>Processed_By</CTableHeaderCell>
                            <CTableHeaderCell>Quantity</CTableHeaderCell>
                            <CTableHeaderCell>Status</CTableHeaderCell>
                            <CTableHeaderCell>Date_processed</CTableHeaderCell>
                            <CTableHeaderCell>Created_At</CTableHeaderCell>
                            <CTableHeaderCell>Updated_At</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {lookup.length ===0? '': lookup.map((item)=>(
                        <CTableRow>
                            
                             <CTableDataCell>{item?.inventory?.name}</CTableDataCell>
                            <CTableDataCell>{item?.drug?.name}</CTableDataCell>
                            <CTableDataCell>{item?.user?.email}</CTableDataCell>
                            <CTableDataCell>{user_id}</CTableDataCell>
                            <CTableDataCell>{item?.quantity}</CTableDataCell>
                            <CTableDataCell>{item?.status}</CTableDataCell>
                              <CTableDataCell>{item?.date_processed}</CTableDataCell>
                            <CTableDataCell>{moment(item?.createdAt).format('lll')}</CTableDataCell>
                            <CTableDataCell>{moment(item?.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
                </DocsExample>
            </CCardBody>
            <CCardFooter></CCardFooter>
        </CCard>
    )
}
export default ViewRequest
