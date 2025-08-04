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

const Request =  () =>{
    const [inv, setInv] =useState([])
    const [drug, setDrug] = useState([])
    const [lookups, setLookups] = useState([])
     const [lookup, setLookup] = useState([])
    
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
     const [user_id, setUser_id] = useState('')
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, inventory_id:''
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{

        if(!(permissions.indexOf("MAKE_REQUEST") > -1)){
            navigate('/')
        }
            

        const load = e =>{
            if(permissions.indexOf("MAKE_REQUEST") > -1){
              setcanAdd(true) 
            }
            
            }
            load()


      const lookup = async e =>{
        try{
        await app.get('/inv/lookup/pharmacy/').then(res=>{
            setLookups(res.data)
        }).catch(err=>{})
        }catch(err){

        }
      }
    
        lookup()
const findAll = async e =>{
    await app.get(`/request/${currentUser?.id}/all`).then(async res=>{
    setLookup(res.data)
    await app.get(`/user/get/0/${res.data.processed_by}/1/0/0/0/0`).then(resp=>{
     setUser_id(resp?.data?.email)
    })

    })
}
findAll();
        
    }, [ navigate])

    const find = async e =>{
        try{
            const id = document.getElementById('type').value
     await app.get(`/pharmacy/${id}`).then(res=>{
        setInv(res.data)
     })
        }catch(err){

        }
    }
    const handleSubmit = async e =>{
        try{
            setLoading(true)
            const ids = document.getElementById('ids').value
            const quantity = document.getElementById('quantity').value
            
             if(ids ==='' || ids === null){
           showToastMessage('Select the store', 'error')
             }else{
                var id = (ids.split('_')[0])
                await app.get(`/pharmacy_store_item/${id}`).then(async res=>{

                await app.post('/request/',{quantity: quantity, inventory_id: res.data.inventory_id, item_id: res.data.drug_id, requested_by: currentUser.id, inventory_item_id: res.data.inventory_item_id, status: 'Pending' }).then(async res=>{
                   // await app.post('/notificats/', {})
                    showToastMessage('Request completed with status: ' + res.statusText, 'success')
                })
               window.location.reload();
                setLoading(false)
                })
             }
        }
        catch(err){
            setLoading(false)
        showToastMessage(err, 'error')
        }
    }

    const handleChanges = async e =>{
        try{
            var con = ''
            con = e.target.value
    
            if((con === null) || (con === ''))
            {}
                else{
            con = (con.split('_')[2])
            document.getElementById('item').value = con
           
    }
        }catch(err){
            showToastMessage(err, 'error')
        }
      }
return(

    <CCol xl={12}>
<CCard>
    <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>Request for Store Item</b></CCardHeader>
    <CCardBody>
<CRow>
    <CCol xl={2}>
        <label>Drug Type</label>
        <CFormSelect name='type' id='type' onChange={find} >
            <option value={0}>--select--</option>
            <option value={'Consumable'}>Consumable</option>
            <option value={'Drug'}>Drug</option>
        </CFormSelect>
    </CCol>
    <CCol xl={2}>
        <label>Inventory</label>
    <input type="text" list="id" id="ids" name='name' placeholder='Search' onBlur={handleChanges} 
             style={{width: '100%', height:'40px'}} />
            
    <datalist id="id">
    {
    inv.length === 0? '': inv.map((item)=>(
    <option width ={100} key={item.id} id={item.id} value={item.id + '_' + item.inventory.name + '_' + item.drug.name + '_'+ item.drug_type + '_'+item.drug_form } />
    ))
    }
    </datalist>
    </CCol>
    <CCol xl={2}>
        <label>Item</label>
        <CFormInput name='item' readOnly style={{ fontWeight:'bold'}}  min={0} placeholder='Item' id='item' type='text' />
    </CCol>
    <CCol xl={2}>
        <label>Quantity</label>
    <CFormInput type='number' style={{ fontWeight:'bold'}}  placeholder='Quantity' min={1} id='quantity' name='quantity' />
    </CCol>
       
    <CCol xl={3}>
        <br></br>
    <Stack direction="" spacing={1}> 
                    
                    <LoadingButton size="small"
                       endIcon={<SendIcon />}
                       loading={loading}
                       loadingPosition="end"
                       variant="contained"
                       onClick={handleSubmit}
                     >
                       <span>
                        {state ===null? 'Submit':'Update'}</span>
                     </LoadingButton>
                       {'  '}         <Goback url='/pharmacy/' />
                   
                    
                    </Stack>
    </CCol>
</CRow>
   <hr /> 
   <DocsExample>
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
                             
                                <CTableDataCell>{item.inventory.name}</CTableDataCell>
                               <CTableDataCell>{item.drug.name}</CTableDataCell>
                               <CTableDataCell>{item.user.email}</CTableDataCell>
                               <CTableDataCell>{user_id}</CTableDataCell>
                               <CTableDataCell>{item.quantity}</CTableDataCell>
                               <CTableDataCell color={item.status === 'Declined'? 'warning':'primary'}>{item.status}</CTableDataCell>
                                 <CTableDataCell>{item.date_processed}</CTableDataCell>
                               <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                               <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                           </CTableRow>
                           ))}
                       </CTableBody>
                   </CTable>
                   </DocsExample>
   </CCardBody>
   <CCardFooter></CCardFooter>
   </CCard>
   </CCol>   
)
}
export default Request