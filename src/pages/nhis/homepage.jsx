import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Box, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Paper, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import { formatCurreny } from '../../components/formatCurrency';
import IconButton from '@mui/material/IconButton';
import baseURLStatic from '../../helpers/imageUrl';


export default function Nhishomepage(){

    const [value, setValue] = useState([]);
    const [patient, setPatient] = useState([]);
    const [Item, setItem] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
     const [loadItem, setloadItem] = useState([]);
    const [inputs, setInputs ] = useState({
        staff_id: currentUser.id,
    })
 const [data, setData] = React.useState([])
 const [insurance, setInsurance] = React.useState([])
 const [hmo, setHmo] = React.useState([])

    useEffect(()=>{
        if(!(permissions.indexOf("NHIS_PAGE") > -1) || state ===null){
            navigate('/NhisDialog/')
        }
        const loadPatient = async e=>{
            try{
           await app.get(`/filter/prescribeddrug/1/${state?.id}`).then(res=>{
            setPatient(res.data)
            
           })
            }catch(err){

            }
        }
        loadPatient()
        const loadpatient = async e =>{
            try{
         await app.get(`/patient/${state?.id}`).then(async res=>{
           setData(res.data)
           if(res.data.has_insurance === 1){
             await app.get(`/patient-insurance/1/${res.data?.id}`).then(re=>{
              setValue(re.data)
              setInsurance(re.data.insurance)
              setHmo(re.data.hmo)
              
             })
           }
         })
            }catch(err){
       
            } 
           }
           loadpatient()
           const loadadditionItem = async e =>{
            try{
          await app.get(`/dispense/${state?.id}`).then(res=>{
            setloadItem(res.data)
          })
        }catch(err){

        }
        }
        loadadditionItem()

    }, [state])

const cleared = async (value, e) =>{
    try{
  await app.put(`/cleared/`, {id: value}).then(res=>{
    navigate('/nhis/homepage/', {state: state})
  showToastMessage('Transaction has been cleared, ' + res.statusText, 'success')
 
  })
    }catch(err){

    }
}
const cleareds = async (value, e) =>{
    try{
        await app.put(`/filter/dispense`, {id: value}).then(res=>{
            navigate('/nhis/homepage/', {state:state})
          showToastMessage('Transaction has been cleared, ' + res.statusText, 'success')
         
          })
        
    }catch(err){

    }
}

    return(
   
 <CCard>
  <ImageUl id={state?.id} />
  <br></br>
  <div style={{marginLeft:10, textAlign:'left'}}>
    <Link to={'/lab/'} state={state}><Chip label='Tests' ></Chip></Link>{' '}
    <Link to={'/NhisPage/'} state={state}><Chip label='Services' ></Chip></Link>{' '}
    <Link to={'/imagingpage/'} state={state}><Chip label='Investigations'  ></Chip></Link>
</div>
        <DocsExample add='Drugs'>
        <CTable striped style={{fontSize:'12px'}}>
            <CTableHead>
                <CTableRow>
                    <CTableHeaderCell></CTableHeaderCell>
                    <CTableHeaderCell>Drug_Name</CTableHeaderCell>
                    <CTableHeaderCell>Dosage_form</CTableHeaderCell>
                    <CTableHeaderCell>Drug_type</CTableHeaderCell>
                    <CTableHeaderCell>Quantity_pres.</CTableHeaderCell>
                    <CTableHeaderCell>Quantity_disp.</CTableHeaderCell>
                    <CTableHeaderCell>Quantity_ret.</CTableHeaderCell>
                    <CTableHeaderCell>Payment_status</CTableHeaderCell>
                    <CTableHeaderCell>Billing_status</CTableHeaderCell>
                    <CTableHeaderCell>Total_price</CTableHeaderCell>
                    <CTableHeaderCell>Auth_code</CTableHeaderCell>
                    <CTableHeaderCell>NHIS Status</CTableHeaderCell>
                    <CTableHeaderCell>Date_nhis_drug_processed</CTableHeaderCell>
                    <CTableHeaderCell>Drug_group</CTableHeaderCell>
                    <CTableHeaderCell>Notes</CTableHeaderCell>
                    <CTableHeaderCell>Frequency</CTableHeaderCell>
                     <CTableHeaderCell>Date_Created</CTableHeaderCell>
                    <CTableHeaderCell>
                        
                    </CTableHeaderCell>
                </CTableRow>
            </CTableHead>
            <CTableBody>
                {
                    patient.length ===0? '': patient.map((item)=>{
                        return(
                        
                <CTableRow>
                    
                    <CTableDataCell>
                    {((item.payment_status ==='Paid') || (item.payment_status ==='Cleared'))?'':
                        <Link onClick={(e) =>{cleared(item.id)}}>Cleared</Link>
                    }
                        </CTableDataCell>
                    <CTableDataCell>{item.drug?.name}</CTableDataCell>
                    <CTableDataCell>{item.dosage_form?.name}</CTableDataCell>
                    <CTableDataCell>{item.drug_type}</CTableDataCell>
                    <CTableDataCell>{item.quantity_prescribed}</CTableDataCell>
                    <CTableDataCell>{item.quantity_dispensed}</CTableDataCell>
                    <CTableDataCell>{item.quantity_returned}</CTableDataCell>
                    <CTableDataCell>{item.payment_status}</CTableDataCell>
                    <CTableDataCell>{item.billing_status}</CTableDataCell>
                    <CTableDataCell>{formatCurreny.format(item.total_price)}</CTableDataCell>
                    <CTableDataCell>{item.auth_code}</CTableDataCell>
                    <CTableDataCell>{item.nhis_status}</CTableDataCell>
                    <CTableDataCell>{item.date_nhis_drug_processed}</CTableDataCell>
                    <CTableDataCell>{item.drug_group}</CTableDataCell>
                    <CTableDataCell>{item.notes}</CTableDataCell>
                    <CTableDataCell>{item.frequency}</CTableDataCell>
                    <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                    <CTableDataCell>
                    {(item.drug_group ==='secondary')?
                   <Link to={`/auth/code/${item.id}`} state={state}>Auth</Link>  
                   :'' }
                    </CTableDataCell>
                    
                </CTableRow>
                    
                )
            })
        }
            </CTableBody>
        </CTable>
        </DocsExample>
         <DocsExample add='Additional Items'>
                  
                  <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
                    <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell></CTableHeaderCell>
                        <CTableHeaderCell>Drug</CTableHeaderCell>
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
           
                           <CTableRow key={item.id}>
                           <CTableDataCell>{((item.payment_status ==='Paid') || (item.payment_status ==='Cleared'))?'':
                        <Link onClick={(e) =>{cleareds(item.id)}}>Cleared</Link>
                    }</CTableDataCell>
                            <CTableDataCell>{item.drug.name}</CTableDataCell>
                            <CTableDataCell>{item.drug_type}</CTableDataCell>
                            <CTableDataCell>{item.quantity_prescribed}</CTableDataCell>
                            <CTableDataCell>{item.quantity_dispensed}
                            
                            </CTableDataCell>
                            <CTableDataCell>{item.quantity_returned}</CTableDataCell>
                            <CTableDataCell>{formatCurreny.format(item.total_price)}</CTableDataCell>
                                      
                            <CTableDataCell>{item.billing_status}</CTableDataCell>
                            <CTableDataCell>{item.payment_status}</CTableDataCell>
                            <CTableDataCell>{moment(item.start_date).format('llll')}</CTableDataCell>
                            <CTableDataCell>{item.user.email}</CTableDataCell>
                            <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                            <CTableDataCell>
                            {
                           item.quantity_returned}
                            </CTableDataCell>
                           </CTableRow>
             
            )
        })
            }
                           </CTableBody>
                  </CTable>
                  </DocsExample>
        </CCard>
    )
}
