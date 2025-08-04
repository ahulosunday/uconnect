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

const Return_item_list =  () =>{
    const [inv, setInv] =useState([])
    const [drug, setDrug] = useState([])
    const [lookups, setLookups] = useState([])
    
    
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, inventory_id:''
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{

        if(!(permissions.indexOf("APPROVE_RETURN") > -1)){
            navigate('/')
        }
            

        const load = e =>{
            if(permissions.indexOf("APPROVE_RETURN") > -1){
              setcanAdd(true) 
            }
            
            }
            load()


      const lookup = async e =>{
        try{
            
         await app.get('/return/item').then(res=>{
            setLookups(res.data)
            console.log(res.data)
        }).catch(err=>{

        })
        }catch(err){
         showToastMessage(err, 'error')
        }
      }
    
        lookup()

       
    }, [ navigate])
     
    
        const findApprove = async(value, e)=>{
            try{
               
              // await app.get(`/return/item/${value}`).then( async res=>{
                await app.put(`/invitem/update/approval/`,{id: value}).then(resp=>{
                    showToastMessage('Approved', 'success')
                })
              // })
            }catch(err){
    
            }
        
         }

return(

    <CCol xl={12}>
<CCard>
    <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>APPROVE RETURNED STORE ITEMS</b></CCardHeader>
    <CCardBody>
        <DocsExample>
<CTable striped style={{fontSize:'13px'}}>
    <CTableHead>
        <CTableRow>
            <CTableHeaderCell>Pharmacy_item</CTableHeaderCell>
            <CTableHeaderCell>Inv_Name</CTableHeaderCell>
            <CTableHeaderCell>Drug_Name</CTableHeaderCell>
            <CTableHeaderCell>Quantity</CTableHeaderCell>
            <CTableHeaderCell>Status</CTableHeaderCell>
            <CTableHeaderCell>Reason_for_return</CTableHeaderCell>
            <CTableHeaderCell>ReturnedBy</CTableHeaderCell>
            <CTableHeaderCell>Date_Received</CTableHeaderCell>
            <CTableHeaderCell>Inventory_Item</CTableHeaderCell>
            <CTableHeaderCell>Date</CTableHeaderCell>
            <CTableHeaderCell></CTableHeaderCell>
        </CTableRow>
    </CTableHead>
    <CTableBody>
        {lookups.length ===0 ?'': lookups.map((item)=>(
        <CTableRow>
            <CTableDataCell>{item.pharmacy_store_item.id}</CTableDataCell>
            <CTableDataCell>{item.inventory.name}</CTableDataCell>
            <CTableDataCell>{item.drug.name}</CTableDataCell>
            <CTableDataCell>{item.quantity}</CTableDataCell>
            <CTableDataCell>{item.status}</CTableDataCell>
            <CTableDataCell>{item.reason_for_return}</CTableDataCell>
            
            <CTableDataCell>{item.user.email}</CTableDataCell>
            <CTableDataCell>{item.date_received}</CTableDataCell>
            <CTableDataCell>{item.inventory_item_id}</CTableDataCell>
            <CTableDataCell>{item.createdAt}</CTableDataCell>
            <CTableDataCell>{
                canAdd?
                item.status ==='Pending'? <Link onClick={(e)=>{findApprove(item.id)}}>Approve</Link>:'':''
                }</CTableDataCell>
            </CTableRow>
            ))}
    </CTableBody>
</CTable>
</DocsExample>
   </CCardBody>
   </CCard>
   </CCol>   
)
}
export default Return_item_list