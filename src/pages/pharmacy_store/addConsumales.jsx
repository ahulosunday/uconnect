import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { AccordionSummary, Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardSubtitle, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment'
import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import AccordionDetails from '@mui/material/AccordionDetails';
import Select from 'react-select';

const Consumablespharmacy_store_Add =  () =>{
    const [data, setData] = useState([])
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
        const [route, setroute] = useState([])
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id, inventory_id:''
        })
        let {id, name } = useParams();
        let datas = []
    const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        }
        useEffect(()=>{
    
            if(!(permissions.indexOf("ADD_PHAR_STORE") > -1)){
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
                if(permissions.indexOf("ADD_PHAR_STORE") > -1){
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
            await app.get(`/inv/lookup/pharmacy/Consumable/${name}`).then(res=>{

            datas = (res.data).map((item)=>{
		     return Object.assign({
			label: item.drug.name,
			value: item.id })
        })
         setLookups(datas)
            }).catch(err=>{})
            }catch(err){
    
            }
          }
         
    const loadRoute = async e =>{
                      try{
                         setLoading(true)
                            await app.get(`/route_of_administration`).then(res=>{
                             setroute(res.data)
                               setLoading(false)
                             }).catch(err=>{
                                 setLoading(false)
                               showToastMessage('Error occured while loading data ...:'+ err, 'error')
                             })
                              }catch(err){
                                 setLoading(false)
                              showToastMessage('Error occured while loading data ...', 'error')
                             }
                             
                         }
                        
              loadRoute();
            measurement();
            loaditem();
            lookup();
        const listInventory = async e =>{
                    try{
                     await app.get(`/inventory/`).then(res=>{
                                 setInv(res.data)
                                  }).catch(err=>{
                             })
                    }catch(err){
            
                    }
                }
        listInventory();
        }, [ navigate, inputs])
    
        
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
            const q = document.getElementById('quantity_remaining').value
            const quantity = document.getElementById('quantity').value
           if(parseInt(quantity) > parseInt(q)){
            showToastMessage('Check the quantity and try again', 'error')
            setLoading(false)
            return false
           }else{
            const route_id = document.getElementById('route_id').value
            if(route_id === '0'){
                showToastMessage('Route can not be empty ...', 'error')
            }else{
                    const unit_price = document.getElementById('unit_price').value
                    inputs.quantity_remaining = quantity
                    inputs.quantity_received = quantity
                    inputs.unit_price = unit_price
                    inputs.total_price = (parseFloat(unit_price) * parseInt(quantity))
                    inputs.route_id = route_id
                    inputs.inventory_id = id
                    //inputs.selling_price = selling_price
                    inputs.inventory_item_id = inputs.id
                    await app.post('/pharmacy_store_item/', inputs).then(res=>{
                    showToastMessage('Record created succesfully ...', 'success')
                    setLoading(false)
                    //navigate('/pharmacy/add',{state:state})
                    document.getElementById('ids').value = ''
                    document.getElementById('quantity_remaining').value = ''
                    document.getElementById('quantity').value = ''
                    document.getElementById('unit_price').value= ''
                }).catch(err=>{
                    setLoading(false)
                    //showToastMessage('Unable to add ...' + err, 'error')
                })
            }
            }
            }
                setLoading(false)
            }
            catch(err){
                setLoading(false)
            showToastMessage(err, 'error')
            }
        }
    
       const handleChanges = async(value, name, e) =>{
        try{
            var con = ''
            con = value
               if((con === null) || (con === ''))
                {
                    showToastMessage('Invalid data', 'error')
                }
                else{
                await app.get(`/inventory-item/${con}/1/2/3/4/5/${name}/1/2`).then(res=>{
                setInputs(res.data)
                
            })
        }    
            }catch(err){
              //  showToastMessage(err, 'error')
            }
          }
           
    return(
        <CCol xl={12}>
    <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>PHARMACY STORE CONSUMABLES</b></CCardHeader
        >
        <CCardBody>
           
            <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<ArrowDownwardIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography component="span">ADD PHARMACY CONSUMABLES</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                 { inv.map((op)=>(
                <> <Link  to={`/Consumablespharmacy_store_Add/${op.id}/${op.name}`} ><Chip label={op.name}></Chip></Link>{' '}</>
            ))}
            
            <Link to={'/pharmacy/add/1/Cash'}><Chip label='DRUGS'></Chip></Link>
    <CRow>
        <CCol xl={4}>
            <label>Search</label>
        <Select
          options={lookups}
          onChange={opt => handleChanges(opt.value, name)}
        />
        </CCol>
        <CCol xl={2}>
            <label>Qty<span style={{fontSize:12}}>({inputs.quantity_remaining} remains)</span></label>
        <CFormInput type='number' style={{ fontWeight:'bold'}} placeholder='Quantity' min={1} id='quantity' name='quantity' />
        </CCol>
        <CCol xl={2}>
            <label>Unit Price</label>
            <CFormInput name='unit_price' placeholder='Unit Price' value={inputs.selling_price} readOnly style={{ fontWeight:'bold'}}  min={0}  id='unit_price' type='number' />
        </CCol>
        <CCol xl={2}>
            <label>Route</label>
            <CFormSelect name='route_id'  placeholder='Route' id='route_id'>
             <option value={0}>--select route--</option>
             {
                route.map((item)=>{
                    return(
                        <option value={item.id}>{item.name}</option>
                    )
                })
             }
                </CFormSelect>
        </CCol>
        <CCol xl={2}>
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
                    
                       
                        
                        </Stack>
        </CCol>
    </CRow>
    
    </Typography>
            </AccordionDetails>
          </Accordion>
        <Accordion>
            <AccordionSummary
              expandIcon={<ArrowDropDownIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography component="span">PHARMACY CONSUMABLES DETAILS</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                <CRow>
                <CCol xl={4}>
                    <label>Inventory</label>
                    <CFormSelect readOnly='readOnly' name='inventory_id' helperText="Select the Inventory/Store" onChange={handleChange} value={inputs?.inventory_id} >
                        {
                            inv.map((item)=>{
                                return(
                                    <option value={item.id} selected={item.id === inputs?.inventory_id? 'selected':''}>{item.name}</option>
                                )
                            })
                        }
                    </CFormSelect>
                    </CCol>
                    <CCol xl={4}>
                        <label>Drug Name</label>
                    <CFormSelect   name='drug_id' helperText="Select the drug"  onChange={handleChange} value={inputs?.drug_id}   >
                       {
                        drug.map((item)=>{
                            return(
                                <option value={item.id} selected={item.id ===inputs?.drug_id? 'selected':''}> {item.code + '/' +item.name}</option>
                            )
                        })
                       }
                        </CFormSelect>
                        </CCol>
                        <CCol xl={4}>
                            <label>Quantity Received</label>
                        <CFormInput  name='quantity_received' id='quantity_received' helperText="Quantity Received" onChange={handleChange} value={inputs?.quantity_received}  type='number' readOnly />
                        </CCol>
                </CRow>
                <CRow>
                        <CCol xl={4}>
                            <label>Quantity Remaining</label>
                        <CFormInput style={{borderColor:'red', fontWeight:'bold'}}  name='quantity_remaining' id='quantity_remaining' helperText="Quantity Remaining" onChange={handleChange} value={inputs?.quantity_remaining}  type='number' readOnly/>
                        </CCol>
                        <CCol xl={4}> 
                            <label>Units</label>
                        <CFormSelect  name='unit_id' helperText="Select the unit" onChange={handleChange} value={inputs?.unit_id}   >
                         {
                            units.map((item)=>{
                                return(
                                    <MenuItem value={item.id}>{item.name}</MenuItem>
                                )
                            })
                         }
                        </CFormSelect>
                        </CCol>
                        <CCol xl={4}>
                        <label>Acquired Price</label>
                        <CFormInput  name='acquired_price' readOnly helperText="Acquired Price" onChange={handleChange} value={inputs?.acquired_price}  type='number' />
                        </CCol>
                </CRow>
                <CRow>
                <CCol xl={4}>
                    <label>Selling Price</label>
                        <CFormInput style={{borderColor:'red', fontWeight:'bold'}}   name='selling_price' helperText="Selling Price" onChange={handleChange} value={inputs?.selling_price}  type='number' readOnly />
                </CCol>
                <CCol xl={4}>
                    <label>Expiration</label>
                        <CFormInput  name='expiration' helperText="Expiring Date"  onChange={handleChange} value={moment(inputs?.expiration).format('YYYY-MM-DD') ?? ''}  type='date' readOnly />
                </CCol>
                <CCol xl={4}>  
                    <label>Dosage Form</label>
                        <CFormSelect name='dosage_form_id' helperText="Select the dosage" label="" onChange={e =>{ handleChange, measure}}  value={inputs?.dosage_form_id ?? ''}   >
                        
                         {
                            dosage.map((item)=>{
                                return(
                                <option value={item.id}>{item.name}</option>
                                )
                            })
                         }
                        </CFormSelect>
                </CCol>
                </CRow>
                <CRow>
    <CCol xl={4}>
        <label>Measurement</label>
                        <CFormSelect name='measurement_id' helperText="Select the measurement"  onChange={handleChange} value={inputs?.measurement_id ?? ''}   >
                          {
                         measurement.map((item)=>{
                                return(
                                    <option value={item.id}>{item.name}</option>
                                )
                            })
                          }
                         </CFormSelect>
                        </CCol>
                        <CCol xl={4}> 
                            <label>Strength</label>     
                         <CFormInput  name='strength_input' helperText="Drug strength level ..." onChange={handleChange} value={inputs?.strength_input}  readOnly  />
                        </CCol>
                        <CCol xl={4}>
                            <label>Drug Form</label>
                         <CFormSelect style={{borderColor:'red', fontWeight:'bold'}}  name='drug_form' helperText="Drug form eg consumales, drug."  onChange={handleChange} value={inputs?.drug_form ?? '' } >
                            <option value={'Consumable'}>Consumable</option>
                            <option value={'Drug'}>Drug</option>
                            </CFormSelect>
                            </CCol>  
                </CRow>
                <CRow>
                            <CCol xl={4}>
                                <label>Drug Type</label>
                            <CFormSelect style={{borderColor:'red', fontWeight:'bold'}}  name='drug_type' helperText="Drug type eg Cash, NHIS, PHIS." onChange={handleChange} value={inputs?.drug_type ?? ''}   >
                             <option value={'NHIS'}>NHIS</option>
                             <option value={'Private'}>Private</option>
                             <option value={'Retainership'}>Retainership</option>
                             <option value={'Cash'}>Cash</option>
                             </CFormSelect>
                           </CCol>
                           <CCol xl={4}>
                            <label>Drug Group</label>
                            <CFormSelect name='drug_group' style={{borderColor:'red', fontWeight:'bold'}}  helperText="Drug Group" label="" onChange={handleChange} value={inputs?.drug_group ?? ''} >
                                                      <option value='primary'>Primary</option>
                                                      <option value='secondary'>Secondary</option>
                                                    </CFormSelect>
                                                    </CCol>
                                                    <CCol xl={4}>  
                                                        <label>Brand</label>                   
                             <CFormInput  name='brand' helperText="Drug brand" onChange={handleChange} value={inputs?.brand}   />
                           </CCol>
                </CRow>
                <CRow>
                <CCol xl={4}>
                    <label>Status</label>
                           <CFormSelect name='status' helperText="Active" onChange={handleChange} value={inputs?.status ?? ''}>
                          <option value={'Active'}>Active</option>
                          <option value={'Inactive'}>Inactive</option>
                        </CFormSelect>
                        </CCol>
                        <CCol xl={4}>
                            <label>Date Received</label>
                        <CFormInput name='date_received' helperText="Date received " onChange={handleChange} value={moment(inputs?.date_received).format('YYYY-MM-DD') ?? ''} readOnly  type='date' />
                         </CCol>
                         <CCol xl={4}>
                            <label>Vendor</label>
                        <CFormSelect name='vendor_id' helperText="Vendor ..." onChange={handleChange} value={inputs?.vendor_id ?? ''} >
                           {
                                 vendor.map((item)=>{
                                    return(
                                        <option value={item.id}>{item.name}</option>
                                    )
                                 })
                           }
                           </CFormSelect>
                           </CCol>
                </CRow>
            </Typography>
            </AccordionDetails>
          </Accordion>
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
    )
    }
export default Consumablespharmacy_store_Add