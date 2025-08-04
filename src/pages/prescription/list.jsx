import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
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



const ListPrescription =  () =>{
    const [value, setValue] = useState([]);
    const [loadItem, setloadItem] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [donotShow, setDonotShow] = useState(true)
    const [inputs, setInputs ] = useState({
        staff_id: currentUser.id,
    })
   
    const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
   handleRefund(event)
  };

  const handleClicks =(event) =>{
    handleRetuned(event)
  }

 

const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

const handleRefund = async (value, e) =>{
    try{
      if((permissions.indexOf("ADD_RETURN") > -1)){
        navigate('/dispense/refund/', {state:{state:state, id:value}})
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
      }catch(err){

    }
}

const handleRetuned = async (value, e )=>{
  try{
    if((permissions.indexOf("ADD_RETURN") > -1)){
navigate('/dispense/addition/item/return', {state:{state:state, id:value}})
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
}
    useEffect(()=>{

        if(!(permissions.indexOf("VIEW_PRESCRIPTION") > -1)){
            navigate('/')
        }
        if(state?.patientGroup ==='Immunization' && state?.immunization_id === undefined){
          
          history.back();
        }
        if(state?.patientGroup ==='Immunization'){
          setDonotShow(false)
        }
        const load = e =>{
            if(permissions.indexOf("ADD_PRESCRIPTION") > -1){
              setcanAdd(true) 
            }
            
            }
           
            load()
            const loadprescription = async e =>{
                try{
               
               await app.get(`/dispense/${state?.id}/1`).then(res=>{
               setValue(res.data)
                
               })
                }catch(err){
                 
                }
            }
            loadprescription()
            const loadadditionItem = async e =>{
                try{
              await app.get(`/dispense/${state?.id}`).then(res=>{
                setloadItem(res.data)
              })
            }catch(err){

            }
            }
            loadadditionItem()
            
    }, [ navigate])

    const Goback = ()=>{
      history.back();
    }
    return (
<CCard>
     <ImageUl id={state?.id} />
     
        <CCardBody style={{fontFamily:'cursive', fontSize:'12px'}}>
          <DocsExample add="Drug Prescription">
            { canAdd &&
          <Link to={'/prescription/add/1'} state={state}><Chip size='small' label='New Prescription'></Chip></Link>}
          
          <CTable striped style={{fontFamily:'cursive', overflow:'auto'}}>
            <CTableHead>
            <CTableRow>
            <CTableHeaderCell></CTableHeaderCell>
                <CTableHeaderCell>Drug_Name</CTableHeaderCell>
                <CTableHeaderCell>Drug_Type</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Prescribed</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Depensed</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Returned</CTableHeaderCell>
                <CTableHeaderCell>Price</CTableHeaderCell>
                
                <CTableHeaderCell>Billed_Status</CTableHeaderCell>
                <CTableHeaderCell>Payment_Status</CTableHeaderCell>
                <CTableHeaderCell>Date_Start</CTableHeaderCell>
                <CTableHeaderCell>Duration_Units</CTableHeaderCell>
                <CTableHeaderCell>AddedBy</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
                <CTableHeaderCell></CTableHeaderCell>
                </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
                 
{ 
value.length===0?'': value.map((item)=>{
    return(
   
                   <CTableRow key={item.id}>
                   <CTableDataCell>

                    { donotShow? canAdd && <Link to={`/additional/item/add/${item.id}`} state={state}><Chip size='small' color='default' label='Add Items'></Chip></Link>:''}
                    </CTableDataCell>
                    <CTableDataCell color='secondary'>{item.drug.name}</CTableDataCell>
                    <CTableDataCell>{item.drug_type}</CTableDataCell>
                    <CTableDataCell>{item.quantity_prescribed}</CTableDataCell>
                    <CTableDataCell >
                        {
                        ((item.payment_status === 'Paid') || (item.payment_status === 'Permitted'))?
                        item.quantity_dispensed===null?
                    <Link to={'/dispense/'} state={{state:state, id:item.id}}>Pending</Link>: item.quantity_dispensed:<em style={{color:'red'}}>Unabled</em> } 
                        </CTableDataCell>
                    <CTableDataCell>{
                    item.quantity_returned===null?'nil':item.quantity_returned}</CTableDataCell>
                    <CTableDataCell color='secondary'>{formatCurreny.format(item.total_price)}</CTableDataCell>
                    
                    <CTableDataCell>{item.billing_status}</CTableDataCell>
                    <CTableDataCell>
                      <Chip size='small' color={item.payment_status !== 'Paid'? 'warning': 'primary'} label={item.payment_status} ></Chip></CTableDataCell>
                    <CTableDataCell>{moment(item.start_date).format('llll')}</CTableDataCell>
                    <CTableDataCell>{item.duration_unit}</CTableDataCell>
                    <CTableDataCell>{item.user.email}</CTableDataCell>
                    <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>

                    <CTableDataCell>
                      { moment().diff(item.createdAt, 'days') > 1 ?'':
                   
                    item.dispense_status ==='Dispensed'?
                    item.quantity_returned ===null?
      <Button
    onClick={e=>{handleClick(item.id)}}
      >
        Options
      </Button>:''
      

    :''}
                    </CTableDataCell>
                   </CTableRow>
     
    )
})
    }
                   </CTableBody>
          </CTable>
          
          </DocsExample>
          <DocsExample add='Additional Item Prescription'>
          
          <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
            <CTableHead>
            <CTableRow>
                
                <CTableHeaderCell>Drug_Name</CTableHeaderCell>
                <CTableHeaderCell>Drug_Type</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Prescribed</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Depensed</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Returned</CTableHeaderCell>
                <CTableHeaderCell>Price</CTableHeaderCell>
                
                <CTableHeaderCell>Billed_Status</CTableHeaderCell>
                <CTableHeaderCell>Payment_Status</CTableHeaderCell>
                <CTableHeaderCell>Date_Start</CTableHeaderCell>
                <CTableHeaderCell>AddedBy</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
                <CTableDataCell></CTableDataCell>
                </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
                 
{ 
loadItem.length===0?'': loadItem.map((item)=>{
    return(
   
                   <CTableRow>
                   
                    <CTableDataCell>{item.drug.name}</CTableDataCell>
                    <CTableDataCell color='secondary'>{item.drug_type}</CTableDataCell>
                    <CTableDataCell>{item.quantity_prescribed}</CTableDataCell>
                    <CTableDataCell color='secondary'>
                    {
                        ((item.payment_status === 'Paid') || (item.payment_status === 'Permitted'))?
                        item.quantity_dispensed===null?
                    <Link to={'/dispense/addional/item'} state={{state:state, id:item.id, item: 'addional'}}>Pending</Link>: item.quantity_dispensed:<em style={{color:'red'}}>Unabled</em> } 
                    
                    </CTableDataCell>
                    <CTableDataCell>{item.quantity_returned===null?'nil':item.quantity_returned}</CTableDataCell>
                    <CTableDataCell color='primary'>{formatCurreny.format(item.total_price)}</CTableDataCell>
                              
                    <CTableDataCell>{item.billing_status}</CTableDataCell>
                    <CTableDataCell>
                    <Chip size='small' color={item.payment_status !== 'Paid'? 'warning': 'primary'} label={item.payment_status} ></Chip></CTableDataCell>
                    <CTableDataCell>{moment(item.start_date).format('llll')}</CTableDataCell>
                    <CTableDataCell>{item.user.email}</CTableDataCell>
                    <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                    <CTableDataCell>
                    { moment().diff(item.createdAt, 'days') > 1 ?'':
                   
                   item.dispense_status ==='Dispensed'?
                   item.quantity_returned ===null?
     <Button
   onClick={e=>{handleClicks(item.id)}}
     >
       Options
     </Button>:''
     

   :''}
                    </CTableDataCell>
                   </CTableRow>
     
    )
})
    }
                   </CTableBody>
          </CTable>
          </DocsExample>
        </CCardBody>
          <CCardFooter><Chip label='Back' onClick={Goback} ></Chip></CCardFooter>
    </CCard>
    )
}
export default ListPrescription

