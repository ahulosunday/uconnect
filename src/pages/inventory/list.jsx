import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import moment from 'moment';
import DeleteIcon from '@mui/icons-material/Delete';
import { FiPauseCircle } from 'react-icons/fi';
import Loadings from '../../components/loading';

const List =  () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state 
    const [listinvent, setListinvent] = useState([])
    const [canAdd, setcanAdd]= useState(false)
    
    
useEffect( ()=>{
 if(!(permissions.indexOf("VIEW_INVENTORY") > -1)){
    navigate('/')
}

const inv = async e =>{
    setLoading(true)
    await app.get('/inventory/').then(res=>{
        setListinvent(res.data)
        setLoading(false)
    }).catch(err=>{
setLoading(false)
    })
}
inv()
const load = e =>{
    if(permissions.indexOf("ADD_INVENTORY") > -1){
      setcanAdd(true) 
    }
    
    }
    load()

}, [navigate])

return(
    <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>Store List</b></CCardHeader>
        <CCardBody>
          <DocsExample href={'inventory/add/'} add="Store List" showAdd={canAdd}>
          <CTable striped>
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Shortname</CTableHeaderCell>
                <CTableHeaderCell>Longname</CTableHeaderCell>
                <CTableHeaderCell>Drug Type</CTableHeaderCell>
                <CTableHeaderCell>Reorder Level</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
<CTableHeaderCell></CTableHeaderCell>
            </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
                    
{
listinvent.length === 0? '':listinvent.map((item)=>{
    return(
        <CTableRow>
        <CTableDataCell>{item.name}</CTableDataCell>
        <CTableDataCell>{item.desc}</CTableDataCell>
        <CTableDataCell>{item.accepted_drug_type}</CTableDataCell>
        <CTableDataCell>{item.refill_level}</CTableDataCell>
        <CTableDataCell>{moment(item.createdAt).startOf('day').fromNow()}</CTableDataCell>
        <CTableDataCell>
        {(permissions.indexOf("EDIT_INVENTORY") > -1) ?
                    <Link to={'/inventory/add'} state={item.id} title='edit '><FiPauseCircle /></Link> : ''} |
                     {(permissions.indexOf("DELETE_INVENTORY") > -1) ?
                     <Link to={'/delete'}  state={item.id +'&/inventory/&/inventory/update/'} style={{color:'red'}} title='delete '><DeleteIcon /></Link>:''}
                     </CTableDataCell>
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
)
}
export default List