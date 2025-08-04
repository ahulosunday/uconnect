import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';

const ListBedWard =  () =>{
    const [measure, setMeasure] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{
        
        if(!(permissions.indexOf("VIEW_BEDWARD") > -1)){
            navigate('/')
        }
        
        const load = e =>{
            if(permissions.indexOf("ADD_BEDWARD") > -1){
              setcanAdd(true) 
            }
            
            }
            load()
        const measurement = async e =>{
            try{
             await app.get('/bedward').then(res=>{
               setMeasure(res.data)
               
             })
            }
            catch(err){

            }
        }

        measurement()
    }, [ navigate])

    return (
<CCard>
        <CCardHeader style={{backgroundColor:'Window', fontFamily:'sans-serif', fontSize:20}} ><b>Ward List</b></CCardHeader>
        <CCardBody>
          <DocsExample href={'bedward/add/'} add="WardList" showAdd={canAdd}>
          <CTable striped>
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Name</CTableHeaderCell>
                <CTableHeaderCell>Occupant Type</CTableHeaderCell>
                <CTableHeaderCell>Services</CTableHeaderCell>
                <CTableHeaderCell>AddedBy</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
<CTableHeaderCell></CTableHeaderCell>
            </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
     
{
measure.length === 0? '':measure.map((item)=>{
    return(
        <CTableRow>
        <CTableDataCell>{item.name}</CTableDataCell>
        <CTableDataCell>{item.occupant_type}</CTableDataCell>
        <CTableDataCell>{item.service.name}</CTableDataCell>
        <CTableDataCell>{item.user.surname}</CTableDataCell>
        <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
        <CTableDataCell>
        {(permissions.indexOf("EDIT_BEDWARD") > -1) ?
                    <Link to={'/bedward/add'} state={item.id} title='edit '><FiPauseCircle /></Link> : ''} |
                     {(permissions.indexOf("DELETE_BEDWARD") > -1) ?
                     <Link to={'/delete'}  state={item.id +'&/bedward/&/bedward/update/'} style={{color:'red'}} title='delete '><DeleteIcon /></Link>:''}
                     </CTableDataCell>
        </CTableRow>
    )
})
}

                   </CTableBody>
          </CTable>
          
          </DocsExample>
        </CCardBody>
    </CCard>
    )
}
export default ListBedWard

