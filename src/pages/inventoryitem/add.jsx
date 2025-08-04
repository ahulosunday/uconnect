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
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import AddConsumables from './consumables';
import Select from 'react-select';
function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}



const AddInventoryItem =  () =>{
    const [inv, setInv] =useState([])
    const [drug, setDrug] = useState([])
    const [consumable, setConsumable] = useState([])
    const [units, setUnits] = useState([])
    const [dosage, setDosage] = useState([]);
    const [measurement, setMeasurement] = useState([])
    const [vendor, setVendor] = useState([])
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [drugId, setDrugId]  = useState(0)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, date_received: moment(new Date()).format('YYYY-MM-DD'), expiration: moment(new Date()).format('YYYY-MM-DD'), 
    })
    var type = 0
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

     const [value, setValue] = React.useState(0);

  const handleChanges = (event, newValue) => {
    setValue(newValue);
  };
  let datas = []
  
    useEffect(()=>{
        
        if(!(permissions.indexOf("VIEW_INVITEM") > -1) || state === null){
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

             await app.get('/units/').then(res=>{
              setUnits(res.data)
             }).catch(err=>{})
             
             await app.get('/dosage').then(res=>{
                setDosage(res.data)
                }).catch(err=>{})
            }catch(err){

            } }

     
        measurement();
       loadDrugs();
    }, [ navigate])

   const loadDrugs = async e =>{
    try{
       
        const q = state.split('_')[1]
        if(q === 'NHIS'){
            type = 'NHIS'
        }
        else{
            type = 'OTHER'
        }
       document.getElementById('drug_type').value = q
        await app.get(`/drug/drug/1/2/3/4/5/6/${type}/${'Drug'}`).then(res=>{
          datas = (res.data).map((item)=>{
		     return Object.assign({
			label: item.name,
			value: item.id })
        })
         setDrug(datas)
            //setDrug(res.data) 
            
          
         }).catch(err=>{

         })
    }catch(err){

    }
   }
   const changeDrug = async(value, e) =>{
    try{
        let id = ''
         id =value
         setDrugId(value)
     await app.get(`/drug/${id}`).then(res=>{
        setConsumable(res.data)
    
     })
    }catch(err){

    }
   }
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
            //inputs.drug_group = document.getElementById('drug_group').value
           
            if(state !== null){
                inputs.quantity_remaining = 0
                inputs.inventory_id = state.split('_')[0]; // document.getElementById('inventory_id').value.split('_')[1]
                inputs.drug_id = drugId;// document.getElementById('drug_id').value
                inputs.drug_form = document.getElementById('drug_form').value
                inputs.unit_id = document.getElementById('unit_id').value
                inputs.dosage_form_id = document.getElementById('dosage_form_id').value
                 inputs.measurement_id = document.getElementById('measurement_id').value
                inputs.drug_type = document.getElementById('drug_type').value
                inputs.drug_group = document.getElementById('drug_group').value
                inputs.status = document.getElementById('status').value
                inputs.vendor_id = document.getElementById('vendor_id').value
                
                await app.post('/invitem/', inputs).then(res=>{
                showToastMessage('Record created succesfully ...', 'success')
                history.back();
                setLoading(false)
            }).catch(err=>{
                setLoading(false)
                
                showToastMessage('Unable to add,  ...' + err, 'error')
            })}
            else{
                inputs.id = state
                inputs.inventory_id = state.split('_')[0];//document.getElementById('inventory_id').value.split('_')[1]
             await app.put('/invitem/update/', inputs).then(res=>{
                setLoading(false)
              showToastMessage('Update is successful', 'success')
              history.back();
             }).catch(err=>{
                showToastMessage('Error occured ...' + err, 'error')
              setLoading(false)
             })
            }
        }
        catch(err){
    
        }
    }

return(
     <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChanges} aria-label="basic tabs example">
          <Tab label="DRUGS" {...a11yProps(0)} />
          <Tab label="CONSUMABLES" {...a11yProps(1)} />
         
        </Tabs>
      </Box>
<CustomTabPanel value={value} index={0}>
<CCard>
   
    <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>ADD DRUGS ({state.split('_')[1]})</b></CCardHeader>
    <CCardBody>
    
<CRow>
<CCol xl={6}>
  <label>Drug Name</label>
  <Select
  options={drug}
    onChange={opt => changeDrug(opt.value)}
   />
</CCol>
 <CCol xl={6}>
                    <CFormInput style={{fontWeight:'bolder'}} name='date_received' helperText="Date received " label="Date Received" onChange={handleChange} value={inputs.date_received}   type='date' />
                    </CCol>
</CRow>
<CRow>
<CCol xl={6}>

                    <CFormInput style={{fontWeight:'bolder'}} name='quantity_received' helperText="Quantity Received" label="Quantity Received" onChange={handleChange} value={inputs.quantity_received}  type='number' />
</CCol>
<CCol xl={6}>
                    <CFormSelect id='unit_id' name='unit_id' helperText="Select the unit" label="Drug Form" onChange={handleChange} value={inputs.unit_id}   >
                    <option disabled>--select--</option>
                     {
                        units.map((item)=>{
                            return(
                                <option value={item.id}>{item.name}</option>
                            )
                        })
                     }
                    </CFormSelect>
</CCol>
</CRow>
<CRow>
<CCol xl={6}>
                    
                    <CFormInput style={{fontWeight:'bolder'}} name='acquired_price' helperText="Acquired Price" label="Acquired price" onChange={handleChange} value={inputs.acquired_price}  type='number' />
            </CCol>
            <CCol xl={6}>        
                    
                    <CFormInput style={{fontWeight:'bolder'}} name='selling_price' helperText="Selling Price" label="Selling Price" onChange={handleChange} value={inputs.selling_price}  type='number' />
     </CCol>
     </CRow>
     <CRow>
     <CCol xl={6}>
                    <CFormInput  name='expiration' helperText="Expiring Date" label="Expiration Date" onChange={handleChange} value={inputs.expiration}  type='date' />
               </CCol>
               <CCol xl={6}>     
                    <CFormSelect id='dosage_form_id' name='dosage_form_id' helperText="Select the dosage" label="Dosage Form" onChange={handleChange} onBlur={measure} value={inputs.dosage_form_id}   >
                    <option disabled>--select--</option>
                    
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
<CCol xl={6}>

                    <CFormSelect id='measurement_id' name='measurement_id' helperText="Select the measurement" label="Measurement/Unit" onChange={handleChange} value={inputs.measurement_id}   >
                    <option disabled>--select--</option>
                      {
                        measurement.map((item)=>{
                            return(
                                <option value={item.id}>{item.name}</option>
                            )
                        })
                      }
                     </CFormSelect>
              </CCol>
              <CCol xl={6}>                          
                     <CFormInput  name='strength_input' helperText="Drug strength level ..." label="Drug Strength" onChange={handleChange} value={inputs.strength_input}   />
 </CCol>
 </CRow>
 <CRow>
 <CCol xl={6}>
                     <CFormInput  name='drug_form'  helperText="Drug form eg consumales, drug." label="Drug Form" id='drug_form' value={consumable.type} />
                       
            </CCol>
            <CCol xl={6}>              
                        <CFormSelect id='drug_type'  name='drug_type' helperText="Drug type eg Cash, NHIS, PHIS." label="Drug Type" onChange={handleChange} value={inputs.drug_type}   >
                        <option disabled>--select--</option>
                       
                         <option value={state.split('_')[1]}>{state.split('_')[1]}</option>
                        
                         </CFormSelect>
                         </CCol>
                         </CRow>
                         <CRow>
                         <CCol xl={6}>
                         <CFormSelect name='drug_group' helperText="Drug Group" onChange={handleChange} id='drug_group' label='Drug Group' value={inputs.drug_group} >
                         <option disabled>--select--</option>
                         <option value={'Primary'}>Primary</option>
                          <option value={'Secondary'}>Secondary</option>
                          <option value={'null'}>Not Available</option>
                         
                        </CFormSelect>
</CCol>
<CCol xl={6}>
                         <CFormInput  name='brand' helperText="Drug brand" label="Brand" onChange={handleChange} value={inputs.brand}   />
                 </CCol>
                 </CRow>
                 
                    <CRow>
                    <CCol xl={6}>
                    <CFormSelect id='vendor_id' name='vendor_id' helperText="Vendor ..." label="Vendor" onChange={handleChange} value={inputs.vendor_id} >
                    <option disabled>--select--</option>
                       {
                             vendor.map((item)=>{
                                return(
                                    <option value={item.id}>{item.name}</option>
                                )
                             })
                       }
                       </CFormSelect>
                       </CCol>
                      <CCol xl={6}>      
                       <CFormSelect id='status' name='status' helperText="Active" label="Status" onChange={handleChange} value={inputs.status}>
                       <option disabled>--select--</option>
                      <option value={'Active'}>Active</option>
                      <option value={'Inactive'}>Inactive</option>
                    </CFormSelect>
               </CCol>
                       </CRow>
                       <br></br>
                <Stack direction="" spacing={1}> <LoadingButton size="small"
                       endIcon={<SendIcon />}
                       loading={loading}
                       loadingPosition="end"
                       variant="contained"
                       onClick={handleSubmit}
                     >
                       <span>
                        {state ===null? 'Submit':'Update'}</span>
                     </LoadingButton>  {'  |'}         <Goback url='/invitem/' />
                   
                    
                    </Stack>
    </CCardBody>
    <CCardFooter></CCardFooter>
</CCard>
</CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <AddConsumables state={state}  />
      </CustomTabPanel>
      
    </Box>
)
}
export default AddInventoryItem