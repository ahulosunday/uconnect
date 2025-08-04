import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import Loadings from '../../components/loading';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
import { AiFillBell, AiFillPicture } from 'react-icons/ai';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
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

const AdditionalTreatment = () =>{

 const [admission, setAdmission] = useState([])
   const [loading, setLoading] = useState(false);
   const [canAdd, setCanadd] = useState(true);
   const [load, setLoad] = useState(true);
   const [filter, setFilter] = useState('a')
   const [addition, setAddition] =useState([])         
   const state  = useLocation().state
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [data, setData] =useState([])
     const [data2, setData2] =useState([])
     const [drug, setDrug] = useState([])
      const [drug_id, setDrug_id] =useState(0)
      const [drug_id1, setDrug_id1] =useState(0)
   const [inputs, setInputs] = useState({
   
      })
        let datas = []
        let datas2 = []
       const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
useEffect(()=>{

 if(state ===null || state?.admission === null || state?.admission === undefined || state?.Discharged ==='Discharged'){
setLoad(false)
 }
if(state?.status === 'Ended'){
 setCanadd(false)
}

 const admissionView = async e =>{
    try{
    await app.get(`/getOne/1/${state?.admission}`).then(res=>{
        setAdmission(res.data)
        
    })
    }catch(err){
        showToastMessage(err, 'error')
    }
 }

 admissionView();
 const filterDrug = async e =>{
    try{
     await app.get(`/filterDrug/${filter}/${'Consumable'}`).then(res=>{
         datas = (res.data).map((item)=>{
		     return Object.assign({
			label: item.name,
			value: item.id })
        })
        setData(datas)
     })
    }catch(err){
        showToastMessage(err, 'error')
    }
 }
 const filterDrug2 = async e =>{
    try{
     await app.get(`/filterDrug/${filter}/${'Drug'}`).then(res=>{
         datas2 = (res.data).map((item)=>{
		     return Object.assign({
			label: item.name,
			value: item.id })
        })
        setData2(datas2)
     })
    }catch(err){
        showToastMessage(err, 'error')
    }
 }
 filterDrug2(); 
 filterDrug();
 const listview = async e =>{
    try{
        await app.get(`/ViewAdditionalTreatmentByPatient/${state?.state}`).then(res=>{
     setAddition(res.data)
      
        })

    }catch(err){
        showToastMessage(err, 'error')
    }
 }
  const listview2 = async e =>{
    try{
        await app.get(`/patient/treatnent/${state?.state}/1/1/2`).then(res=>{
         setDrug(res.data)
         console.log(res.data)
      
        })

    }catch(err){
        showToastMessage(err, 'error')
    }
 }
 listview();
 listview2();
}, [filter])

const setValues = (value) =>{
   setDrug_id(value)
}

const setValues2 = (value) =>{
   setDrug_id1(value)
}
   const handleSubmit = async e =>{
    setLoading(true)
    try{
       inputs.patient_id = state?.state
       inputs.visit_id = admission?.visit_id
       inputs.admission_id = admission?.id
      
       inputs.drug = drug_id.split('_')[1]
       inputs.drug_id = drug_id.split('_')[0]
       inputs.dosage_administered = document.getElementById('dosage_administered').value
       inputs.quantity = document.getElementById('quantity').value
       inputs.remarks = document.getElementById('remarks').value
       inputs.staff_id = currentUser.id
       inputs.date_entered = document.getElementById('date_entered').value
       
       await app.post('/addAdditionalTreatment/', inputs).then(res=>{
        showToastMessage('Record posted with status: '+ res.statusText, 'success')
        setLoading(false)
        window.location.reload();
       })
    }catch(err){
        setLoading(false)
        showToastMessage(err, 'error')
    }
   }

  const handleSubmitDrug = async e =>{
    setLoading(true)
    try{
       inputs.patient_id = state?.state
       inputs.visit_id = admission?.visit_id
       inputs.admission_id = admission?.id
      
       inputs.drug = drug_id1.split('_')[1]
       inputs.drug_id = drug_id1.split('_')[0]
       inputs.dosage_administered = document.getElementById('dosage_administered').value
       inputs.remarks = document.getElementById('remarks').value
       inputs.staff_id = currentUser.id
       inputs.date_entered = document.getElementById('date_entered').value
      
       await app.post('/patient_treatnent/2/2/2/2/2/2/2/2/2', inputs).then(res=>{
        showToastMessage('Record posted with status: '+ res.statusText, 'success')
        setLoading(false)
        window.location.reload();
       })
    }catch(err){
        setLoading(false)
        showToastMessage(err, 'error')
    }
   }
    const goback = () =>{
        history.back();
    }
    return(
        <CCard>
            <ImageUl id={state?.state} />
            <CCardHeader><Chip label='Back' onClick={goback}></Chip></CCardHeader>
            <CCardBody>
<Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Drug Administration" {...a11yProps(0)} />
          <Tab label="Additional Items" {...a11yProps(1)} />
          
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <CRow>
            <CCol xl={4}>
<DocsExample add='Drugs'>
               
                <CRow>
                    <CCol xl={12}>
                        <Select
                          options={data2}
                          onChange={opt => setValues2(opt.value + '_' + opt.label)}
                        />
                       
                    </CCol>
                    </CRow>
                    <CRow>
                    <CCol xl={12}>
                    <CFormInput label='Dosage Administered' name='dosage_administered' id='dosage_administered' />
                    </CCol>
                    
                </CRow>
                    <CRow>
                    <CCol xl={12}>
                     <CFormInput label='Date Administered' type='datetime-local' name='date_entered' id='date_entered' />
                    </CCol>
                   
                    </CRow>
                    <CRow>
                         <CCol xl={12}>
                    <CFormTextarea label='Remark' rows={3} name='remarks' id='remarks' ></CFormTextarea>
                    </CCol>
                    </CRow>
                    
                 <CRow>
                    <CCol xl={12}>
                  <br></br>
                  {(setLoad && canAdd)?
                  <Stack direction="" spacing={1}>
                     <LoadingButton size="small"
                    endIcon={<SendIcon />}
                    loading={loading}
                    loadingPosition="end"
                    variant="contained"
                    onClick={handleSubmitDrug}
                                               >
                    <span>
                    Save</span>
                    </LoadingButton>        
                                             
                                              
                    </Stack>
                     :'' }
                    </CCol>
                    
                </CRow>
                 
               
            </DocsExample>
            </CCol>
            <CCol xl={8}>
                 <DocsExample add='Lists'>
                <CTable striped style={{fontSize:'12px'}}>
    <CTableHead>
    <CTableRow>
    
    <CTableHeaderCell>Drug Administered</CTableHeaderCell>
    <CTableHeaderCell>Dosage</CTableHeaderCell>
    <CTableHeaderCell>Remarks</CTableHeaderCell>
    <CTableHeaderCell>Date_administered</CTableHeaderCell>
    <CTableHeaderCell>Attended_By</CTableHeaderCell>
    </CTableRow>
                    </CTableHead>
<CTableBody>
    {drug.length ===0? '': drug.map((item)=>(
<CTableRow>
<CTableDataCell>{item?.drug}</CTableDataCell>
 <CTableDataCell>{item?.dosage_administered}</CTableDataCell>
<CTableDataCell>{item?.remarks}</CTableDataCell>
    <CTableDataCell>{moment(item?.date_entered).format('lll')}</CTableDataCell>
    <CTableDataCell>{item?.user.email}</CTableDataCell>
    
                                     
    </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
            </DocsExample>
            </CCol>
        </CRow>
        </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <CRow>
            <CCol xl={4}>
<DocsExample add='Additional Items'>
               
                <CRow>
                    <CCol xl={12}>
                       <Select
                       options={data}
                        onChange={opt => setValues(opt.value + '_' + opt.label)}
                       />
                    </CCol>
                    </CRow>
                    <CRow>
                    <CCol xl={12}>
                    <CFormInput label='Dosage Administered' name='dosage_administered' id='dosage_administered' />
                    </CCol>
                    
                </CRow>
                <CRow>
                    <CCol xl={12}>
                        <CFormInput type='number' label='Qty_administered ' name='quantity' id='quantity' />
                    </CCol>
                    </CRow>
                    <CRow>
                    <CCol xl={12}>
                     <CFormInput label='Date Administered' type='datetime-local' name='date_entered' id='date_entered' />
                    </CCol>
                   
                    </CRow>
                    <CRow>
                         <CCol xl={12}>
                    <CFormTextarea label='Remark' rows={3} name='remarks' id='remarks' ></CFormTextarea>
                    </CCol>
                    </CRow>
                    
                 <CRow>
                    <CCol xl={12}>
                  <br></br>
                  {(setLoad && canAdd)?
                  <Stack direction="" spacing={1}>
                     <LoadingButton size="small"
                    endIcon={<SendIcon />}
                    loading={loading}
                    loadingPosition="end"
                    variant="contained"
                    onClick={handleSubmit}
                                               >
                    <span>
                    Save</span>
                    </LoadingButton>        
                                             
                                              
                    </Stack>
                     :'' }
                    </CCol>
                    
                </CRow>
                 
               
            </DocsExample>
            </CCol>
            <CCol xl={8}>
                 <DocsExample add='Lists'>
                <CTable striped style={{fontSize:'12px'}}>
    <CTableHead>
    <CTableRow>
    
    <CTableHeaderCell>Additional items</CTableHeaderCell>
    <CTableHeaderCell>Dosage</CTableHeaderCell>
    <CTableHeaderCell>Qty</CTableHeaderCell>
    <CTableHeaderCell>Remarks</CTableHeaderCell>
    <CTableHeaderCell>Date_administered</CTableHeaderCell>
    <CTableHeaderCell>Attended_By</CTableHeaderCell>
    </CTableRow>
                    </CTableHead>
<CTableBody>
{addition.length ===0? '': addition.map((item)=>(
<CTableRow>
<CTableDataCell>{item?.drug}</CTableDataCell>
 <CTableDataCell>{item?.dosage_administered}</CTableDataCell>
<CTableDataCell>{item?.quantity}</CTableDataCell>
<CTableDataCell>{item?.remarks}</CTableDataCell>
    <CTableDataCell>{moment(item?.date_entered).format('lll')}</CTableDataCell>
    <CTableDataCell>{item?.user.email}</CTableDataCell>
    
                                     
    </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
            </DocsExample>
            </CCol>
        </CRow>
      </CustomTabPanel>
     
    </Box>


           
            
            </CCardBody>
            <CCardFooter></CCardFooter>

        </CCard>
    )
}
export default AdditionalTreatment