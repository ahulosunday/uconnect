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

const Updates =  () =>{
    const [inv, setInv] =useState([])
    const [drug, setDrug] = useState([])
    const [lookups, setLookups] = useState([])
    const [units, setUnits] = useState([])
    const [dosage, setDosage] = useState([]);
    const [measurement, setMeasurement] = useState([])
    const [vendor, setVendor] = useState([])
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [canShow, setCanShow] = useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id,
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{

        if(!(permissions.indexOf("VIEW_INVITEM") > -1)){
            navigate('/')
        }
            
        const laodVendor = async e =>{
            try{
           await app.get('/vendor').then(res=>{
            setVendor(res.data)
           }).catch(err=>{

           })
            }catch(err){

            }
        }
        laodVendor()

        const load = e =>{
            if(permissions.indexOf("ADD_INVITEM") > -1){
              setcanAdd(true) 
            }
            
            }
            load()

        const measurement = async e =>{
            try{
             await app.get('/inventory/').then(res=>{
               setInv(res.data)
            
             }).catch(err=>{

             })

             await app.get('/drug').then(res=>{
                setDrug(res.data)
             }).catch(err=>{

             })
            
             await app.get('/units/').then(res=>{
              setUnits(res.data)
             }).catch(err=>{})
             
             await app.get('/dosage').then(res=>{
                setDosage(res.data)
                }).catch(err=>{})
            }catch(err){

            }
        }

      const loaditem = async e =>{
        try{
            if(state === null ){
           
            }
            else{
           
                await app.get(`/inventory-item/${state}/1/2/3/4/5`).then(res=>{
                     setInputs(res.data)
                }).catch(err=>{
            
                })
            }
        }catch(err){}
      }

      const lookup = async e =>{
        try{
        await app.get('/inv/lookup/pharmacy/').then(res=>{
            setLookups(res.data)
        }).catch(err=>{})
        }catch(err){

        }
      }
        measurement()
        loaditem()
        lookup()
    }, [ navigate])

    
    const measure = async e =>{
        try{
            
            await app.get(`/measurement/all/${e.target.value}`).then(res=>{
                setMeasurement(res.data)
                }).catch(err=>{})
        }catch(err){}
    }

    const handleSubmit = async e =>{
        try{
            setLoading(true)
            if(state === null){
                
                const quantity = document.getElementById('quantity').value
                const unit_price = document.getElementById('unit_price').value
                const selling_price = document.getElementById('selling_price').value
                inputs.quantity_received = quantity
                inputs.unit_price = unit_price
                inputs.total_price = (selling_price * quantity)
                inputs.selling_price = selling_price
                await app.post('/pharmacy_store_item/', inputs).then(res=>{
                showToastMessage('Record created succesfully ...', 'success')
                setLoading(false)
            }).catch(err=>{
                setLoading(false)
                showToastMessage('Unable to add ...' + err, 'error')
            })}
            else{
                inputs.id = state

             await app.put('/invitem/update/', inputs).then(res=>{
                setLoading(false)
              showToastMessage('Update is successful', 'success')
             }).catch(err=>{
                showToastMessage('Error occured ...' + err, 'error')
              setLoading(false)
             })
            }
            setLoading(false)
        }
        catch(err){
        showToastMessage(err, 'error')
        }
    }
  const checkup = async e =>{
    try{
        const quantity = document.getElementById('quantity').value
        const quantity_received = document.getElementById('quantity_received').value
    if(parseInt(quantity) <= parseInt(quantity_received)){
        setCanShow(true)
      }
    if((parseInt(quantity) <= 0) || NaN(quantity) ){
        setCanShow(false)
      }
      
    }catch(err){
    }
  }
    const handleChanges = async e =>{
        try{
            
        await app.get(`/inventory-item/${(e.target.value.split(' ')[0])}/1/2/3/4/5`).then(res=>{
            setInputs(res.data)
            
        }).catch(err=>{})
        }catch(err){}
      }
return(
   
    <CCol xl={12}>
<CCard>
    <CCardHeader style={{backgroundColor:'burlywood', fontFamily:'sans-serif', fontSize:20}} ><b>Stocking</b></CCardHeader>
    <CCardBody>
<CRow>
    <CCol xl={3}>
    <input type="text" list="id" id="ids" name='name' placeholder='Search' onChange={handleChanges} 
             style={{width: '100%', height:'40px'}} />
            
    <datalist id="id">
    {
    lookups.length === 0? '': lookups.map((item)=>(
    <option width ={100} key={item.id} id={item.id} value={item.id + ' ' + item.drug.name } />
    ))
    }
    </datalist>
    </CCol>
    <CCol xl={3}>
    <CFormInput type='number' placeholder='Quantity' id='quantity' onChange={checkup} name='quantity' />
    </CCol>
    <CCol xl={3}>
        <CFormInput name='unit_price' placeholder='Unit Price' id='unit_price' type='number' />
    </CCol>
    <CCol xl={3}>
    <CFormInput name='selling_price' placeholder='Selling Price' id='selling_price' type='number' />
    </CCol>
</CRow>
    
        <br></br>
        <CTable>
            <CRow>
                <CTableDataCell>
                <TextField select name='inventory_id' helperText="Select the Inventory/Store" onChange={handleChange} value={inputs.inventory_id ?? ''} >
                    {
                        inv.map((item)=>{
                            return(
                                <MenuItem value={item.id}>{item.name}</MenuItem>
                            )
                        })
                    }
                </TextField>

                <TextField select name='drug_id' helperText="Select the drug"  onChange={handleChange} value={inputs.drug_id ?? ''}   >
                   {
                    drug.map((item)=>{
                        return(
                            <MenuItem value={item.id}>{item.code + '/' +item.name}</MenuItem>
                        )
                    })
                   }
                    </TextField>

                    <TextField  name='quantity_received' id='quantity_received' helperText="Quantity Received" onChange={handleChange} value={inputs.quantity_received}  type='number' disabled/>

                    <TextField select name='unit_id' helperText="Select the unit" onChange={handleChange} value={inputs.unit_id ?? ''}   >
                     {
                        units.map((item)=>{
                            return(
                                <MenuItem value={item.id}>{item.name}</MenuItem>
                            )
                        })
                     }
                    </TextField>

                    
                    <TextField  name='acquired_price' helperText="Acquired Price" onChange={handleChange} value={inputs.acquired_price}  type='number' />
                    
                    
                    <TextField  name='selling_price' helperText="Selling Price" onChange={handleChange} value={inputs.selling_price}  type='number' />

                    <TextField  name='expiration' helperText="Expiring Date"  onChange={handleChange} value={moment(inputs.expiration).format('YYYY-MM-DD') ?? ''}  type='date' />
                    
                    <TextField select name='dosage_form_id' helperText="Select the dosage" label="" onChange={e =>{ handleChange, measure}}  value={inputs.dosage_form_id ?? ''}   >
                    
                     {
                        dosage.map((item)=>{
                            return(
                            <MenuItem value={item.id}>{item.name}</MenuItem>
                            )
                        })
                     }
                    </TextField>

                    <TextField select name='measurement_id' helperText="Select the measurement"  onChange={handleChange} value={inputs.measurement_id ?? ''}   >
                      {
                     measurement.map((item)=>{
                            return(
                                <MenuItem value={item.id}>{item.name}</MenuItem>
                            )
                        })
                      }
                     </TextField>
                                        
                     <TextField  name='strength_input' helperText="Drug strength level ..." onChange={handleChange} value={inputs.strength_input}   />

                     <TextField select  name='drug_form' helperText="Drug form eg consumales, drug."  onChange={handleChange} value={inputs.drug_form ?? '' } >
                        <MenuItem value={'Consumable'}>Consumable</MenuItem>
                        <MenuItem value={'Drug'}>Drug</MenuItem>
                        </TextField>
                          
                        <TextField select  name='drug_type' helperText="Drug type eg Cash, NHIS, PHIS." onChange={handleChange} value={inputs.drug_type ?? ''}   >
                         <MenuItem value={'NHIS'}>NHIS</MenuItem>
                         <MenuItem value={'Private'}>Private</MenuItem>
                         <MenuItem value={'Retainership'}>Retainership</MenuItem>
                         <MenuItem value={'Cash'}>Cash</MenuItem>
                         </TextField>

                         <TextField  name='brand' helperText="Drug brand" onChange={handleChange} value={inputs.brand}   />
                       
                       <TextField select name='status' helperText="Active" onChange={handleChange} value={inputs.status ?? ''}>
                      <MenuItem value={'Active'}>Active</MenuItem>
                      <MenuItem value={'Inactive'}>Inactive</MenuItem>
                    </TextField>

                    <TextField name='date_received' helperText="Date received " onChange={handleChange} value={moment(inputs.date_received).format('YYYY-MM-DD') ?? ''}   type='date' />

                    <TextField select name='vendor_id' helperText="Vendor ..." onChange={handleChange} value={inputs.vendor_id ?? ''} >
                       {
                             vendor.map((item)=>{
                                return(
                                    <MenuItem value={item.id}>{item.name}</MenuItem>
                                )
                             })
                       }
                       </TextField>
                       </CTableDataCell>
                <CTableDataCell>
                <Stack direction="" spacing={1}> 
                    {canShow? 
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
                     :''}  {'  '}         <Goback url='/pharmacy/' />
                   
                    
                    </Stack>
                </CTableDataCell>
            </CRow>
        </CTable>
    </CCardBody>
    <CCardFooter></CCardFooter>
</CCard>
     </CCol>
    
)
}
export default Updates