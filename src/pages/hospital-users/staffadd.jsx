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
import { v1 } from "uuid";
import baseURLStatic from '../../helpers/imageUrl';

const AddStaff =  () =>{
    const [measure, setMeasure] = useState([]);
    const [dosage, setDosage] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [uiid, setUiid] = useState(v1())
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
     const [roleid, setRolid] = useState(3)
     const [title, setTitle] = useState('')
      const [ imgurl , setImgUrl] = useState("")
       const [file, setFile] = useState(null)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{
        if(!(permissions.indexOf("ADD_STAFF") > -1)){
            navigate('/')
        }
    const loadData = async e =>{
        try{
       if(state === null){    
        setTitle('Add New Staff')
       }
       else{
        setTitle('Update Staff')
        await app.get(`/staff/${state}`).then(res=>{
            setInputs(res.data)
        }).catch(err=>{
            showToastMessage(err, 'error')
        })
       }
        }catch(err){

        }
    }
       loadData() 
    }, [ navigate])

    const handleSubmit = async e =>{
        try{
            setLoading(true)
            inputs.department = document.getElementById('department').value
            inputs.gender = document.getElementById('gender').value
            inputs.date_of_birth = document.getElementById('date_of_birth').value
            if(state === null){
              const formData = new FormData();
                      formData.append('file', file)
                      await app.post('/uploadfile', formData).then(async ress =>{
                        inputs.photo = ress.data.filename
             await app.post("/users", {
                    username:inputs.username,
                     password:inputs.password,
                     email:inputs.email,
                     uiid:uiid, 
                     roleid:roleid, 
                     imgurl: inputs.photo,
                     surname: inputs.firstname, 
                     othername: (inputs.lastname + ' ' + inputs.middlename), phone: inputs.phone,
                     department: inputs.department, 
                     isActive: 0}).then(async resp=>{
            await app.post('/staff', inputs).then( res=>{
           
                showToastMessage('Record created succesfully ...', 'success')
                setLoading(false)
                      
            }).catch(err=>{
                setLoading(false)
                showToastMessage('Unable to add record...', 'error')
                
            })
        })
                      })
        }
            else{
                inputs.id = state
             await app.put('/staff', inputs).then(res=>{
                setLoading(false)
              showToastMessage('Update is successful', 'success')
             }).catch(err=>{
                showToastMessage('Error occured ...' + err, 'error')
              setLoading(false)
             })
            }
            navigate('/staff/')
        }
        catch(err){
    
        }
    }

return(
    <CCol xl={12}>
<CCard>
    <CCardHeader  ><b>{title}</b></CCardHeader>
    <CCardBody>
        {state ===null?  <img className="uploadImg" alt="" src={imgurl}
        style={{height:'100px', width:'100px'}}  id="cxfileimg" />:
        <img className="uploadImg" alt="" src={ `${baseURLStatic}${inputs.photo}`}
        style={{height:'100px', width:'100px'}}  id="cxfileimg" />}
        <br></br><br></br>
        {state===null?
         <CFormInput style={{width:'100px'}} title="Upload passport" type="file" name="file" onChange={e =>{
                    setFile(e.target.files[0])
                    setImgUrl(URL.createObjectURL(e.target.files[0]));
                  }}
                    />:''}
                    <br />
        <CRow>
            <CCol xl={6}>
                    <label>Surname</label>
                <CFormInput name='firstname' onChange={handleChange} value={inputs.firstname}  />
                </CCol>
                <CCol xl={6}>
                <label>Lastname</label>
                <CFormInput name='lastname' onChange={handleChange} value={inputs.lastname}   />
                </CCol>
        </CRow>
               <CRow>
                <CCol xl={6}>
                    <label>Middlename</label>
                <CFormInput name='middlename'   onChange={handleChange} value={inputs.middlename}   />
                </CCol>
                <CCol xl={6}>
                    <label>Email Address</label>
                <CFormInput name='email' variant="standard"  onChange={handleChange} value={inputs.email} type='email'   />
                </CCol>
                </CRow>
                <CRow>
                    <CCol xl={6}>
                        <label>Department</label>
                <CFormSelect name='department' id='department' onChange={handleChange} value={inputs.department}  >
                    <option disabled>--select--</option>
                <option value={'General Practitioner'}>General Practitioner</option>
<option value={'Nurse'}>Nurse</option>
<option value={'Pharmacy'}>Pharmacy</option>
<option value={'Medical Records'}>Medical Records</option>
<option value={'Customer Care'}>Customer Care</option>
<option value={'Pharmacy Store'}>Pharmacy Store</option>
<option value={'Lab Store'}>Lab Store</option>
<option value={'Laboratory'}>Laboratory</option>
<option value={'Radiology'}>Radiology</option>
<option value={'NHIS'}>NHIS</option>
<option value={'Finance Officer'}>Finance Officer</option>
<option value={'Obstetrics and gynaecologist'}>Obstetrics and gynaecologist</option>
<option value={'Urologist'}>Urologist</option>
<option value={'Pediatrician'}>Pediatrician</option>
<option value={'Opthalmologist'}>Opthalmologist</option>
<option value={'Endocrinologist'}>Endocrinologist</option>
<option value={'Optician'}>Optician</option>
<option value={'Orthopaedist'}>Orthopaedist</option>
<option value={'Cardiologist'}>Cardiologist</option>
<option value={'Physiotherapist'}>Physiotherapist</option>
</CFormSelect>
</CCol>
    <CCol xl={6}>
    <label>DoB</label>
<CFormInput name='date_of_birth' id='date_of_birth' onChange={handleChange} type='date' value={moment(inputs.date_of_birth).format('YYYY-MM-DD')}   />
</CCol>
</CRow>
<CRow>
<CCol xl={6}>
    <label>Gender</label>
     <CFormSelect  name='gender' id='gender' onChange={handleChange} value={inputs.gender}   >
                        <option disabled>--select--</option>
                        <option value='Male'>Male</option>
                        <option value='Female'>Female</option>
                        </CFormSelect>
</CCol>
    <CCol xl={6}>
        <label>Phone</label>
 <CFormInput name='phone'  onChange={handleChange} value={inputs.phone}   />
</CCol>
</CRow>
<CRow>
<CCol xl={6}>
    <label>Address</label>
  <CFormInput  name='address' onChange={handleChange} value={inputs.address}   />
</CCol>
{state === null? 
    <CCol xl={6}>
        <label>Username</label>
                    <CFormInput name='username' onChange={handleChange} value={inputs.username}   />
           </CCol>:''}
           </CRow>
           <CRow>
            {state === null?
           <CCol xl={6}>
            <label>Password</label>
                    <CFormInput name='password' onChange={handleChange} value={inputs.password} type='password' />
           </CCol>: ''}
                <CCol xl={6}>
                    <label></label>
                <Stack direction="" spacing={1}> <LoadingButton size="small"
                       endIcon={<SendIcon />}
                       loading={loading}
                       loadingPosition="end"
                       variant="contained"
                       onClick={handleSubmit}
                     >
                       <span>
                        {state ===null? 'Submit':'Update'}</span>
                     </LoadingButton>  {'  |'}         <Goback url='/staff/' />
                   
                    
                    </Stack>
            </CCol>
            </CRow>
            
    </CCardBody>
    <CCardFooter></CCardFooter>
</CCard>
</CCol>
)
}
export default AddStaff