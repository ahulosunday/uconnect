import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import { DocsExample } from '../../components';
import TextField from '@mui/material/TextField';
import { Alert, Button, Chip, Radio, Stack, Typography } from '@mui/material';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Autocomplete from '@mui/material/Autocomplete';
import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";
import { CButton, CCard, CCardBody, CCardFooter, CCardText, CCol, CContainer, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import app from '../../helpers/axiosConfig';
import LoadingButton from '@mui/lab/LoadingButton';
import Goback from '../../components/goback';
import { AuthContext } from '../../context/authContext';
import { useLocation, useNavigate } from 'react-router-dom';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from '../../components/toast';
import 'react-phone-number-input/style.css'
import {Buffer} from 'buffer';
import moment from 'moment'
import baseURLStatic from '../../helpers/imageUrl';
import Select from 'react-select';
import { formatCurreny } from '../../components/formatCurrency';

//import { converBase64ToImage } from 'convert-base64-to-image'

const videoConstraints = {
  width: 640,
  height: 480,
  facingMode: "user",
}; 

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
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

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);
 const [msg, setMsg] = React.useState('');
    const [loading, setLoading]= React.useState(false)
    const {currentUser, permissions } = React.useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [ids, setIds] = React.useState([])
    const [country, setCountry] = React.useState([])
    const [regions, setRegion] = React.useState([])
        const [states, setStates] = React.useState([])
        const [states1, setStates1] = React.useState([])
        const [lgas, setLgas] = React.useState([])
        const [ imgurl , setImgUrl] = React.useState("")
        const [statusState, setStatusState] = React.useState(false);
        const [data, setData] = React.useState([])
        const img = ['png', 'jpeg', 'jpg', 'gif','PNG', 'JPEG', 'JPG', 'GIF']
        const [file, setFile] = React.useState(null)
        const [ patient, setPatient ] = React.useState([])
        const [show, setShow] = React.useState(false)
        const [services, setServices] = useState([])
        const [amt, setAmt] = useState(0)
        const [service_name, setservice_name] = useState('')
        const [ServiceGroup, setServiceGroup] = useState('')
        const [webcamImg, setwebcamImg] = useState(false)
        const webcamRef = useRef(null);
        const [hmo, setHmo] = useState([])
        const [insurances, setInsurances] = useState([])
        const [getGifship, setGifship] = useState([]);
        const [getGifshipType, setGifshipType] = useState([]);
        const [fifshipPkgs, setGifshipPkgs] = useState([])
        const [plan, setplan] = useState([])
        const [name, setName] = useState('a')
        const [service_id, setservice_id] = useState(0)
        let datas = []
    const [ inputs, setInputs ] = React.useState({
       staff_id: currentUser?.id, department: currentUser?.department,
       
    })

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChanges = e =>{
    setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    
}

  const handleSubmit = async e =>{
    try{ 
            const formData = new FormData();
            formData.append('file', file)
            await app.post('/uploadfile', formData).then(async ress =>{
              inputs.photo  = ress.data.filename
              inputs.short_name = data.short_name
 
              if(statusState){ 
                const state1=1
                inputs.has_insurance = state1
  
            inputs.insurance_id = document.getElementById('insurance_id').value
            inputs.gifshipId = document.getElementById('gifshipId').value
            inputs.gifshipTypeId = document.getElementById('gifshipTypeId').value
            inputs.gifshipPackageId = document.getElementById('gifshipPackageId').value
            inputs.hmo_id = document.getElementById('hmo_id').value
            inputs.plan = document.getElementById('plan').value
            inputs.enrollee_id = document.getElementById('enrollee_number').value
            
            //========================
            inputs.service_name = null
            inputs.ServiceGroup = null
            inputs.service_id = null //document.getElementById('service').value
            inputs.amount = null //document.getElementById('amount').value
            //inputs.organisation = document.getElementById('organisation').value
            //inputs.insurance_id = getInsurance.id//document.getElementById('insurance').value
            //inputs.hmo_id = gethmos.id
                }
                else
               {
                  const state1 = 0
                  inputs.has_insurance = state1
                  inputs.service_id = service_id;//document.getElementById('service').value
                inputs.amount = document.getElementById('amount').value
                inputs.service_name = document.getElementById('service_name').value
                inputs.ServiceGroup = ServiceGroup;
                 }
                 
                //inputs.patient_type = document.getElementById('patient_type').value
              if(show ===  true){
                inputs.principal_id = document.getElementById('principal_id').value.split(' ')[0] //getPrincipal.id
                inputs.relationship_to_principal = document.getElementById('relationship_to_principal').value
                   }
            else if(show === false){
              inputs.principal_id = null  //getPrincipal.id
              inputs.relationship_to_principal =  null
            }
            inputs.title = document.getElementById('title').value      
            inputs.religion = document.getElementById('religion').value
            inputs.gender = document.getElementById('gender').value
            inputs.marital_status = document.getElementById('marital_status').value
            inputs.country = document.getElementById('country').value
            inputs.patient_type = document.getElementById('patient_type').value
            inputs.address = document.getElementById('address').value
            inputs.next_of_kin_address = document.getElementById('next_of_kin_address').value
            inputs.next_of_kin_phone = document.getElementById('next_of_kin_phone').value
            inputs.occupation = document.getElementById('occupation').value
            inputs.next_of_kin_relationship = document.getElementById('next_of_kin_relationship').value
            inputs.next_of_kin_name = document.getElementById('next_of_kin_name').value
            inputs.patient_status = 'Outpatient'
           // inputs.patient_status = document.getElementById('patient_status').value
             inputs.region = document.getElementById('region').value
    //inputs.bloodtype = document.getElementById('bloodtype').value,
    //inputs.rhfactor = document.getElementById('rhfactor').value,
    //inputs.weight = document.getElementById('weight').value,
    //inputs.height = document.getElementById('height').value,
       await app.post('/patient', inputs)
       .then(res=>{
         setIds(res.data);
        navigate('/Complete/', {state: res.data})
         showToastMessage('Patient successfuly added ', 'success')
    }).catch(err=>{
showToastMessage(err, 'error')
    })
  
              }).catch(err=>{
               showToastMessage('Error: Inable to load data', 'error')
              })
            }
         // }
            catch(err){
              showToastMessage(err, 'error')
            }
            }
const showDependant = async e =>{
     const value = e.target.value
     if(value === 'dependant'){
      setShow(true)
     }
     else setShow(false)
}
  React.useEffect(()=>{
    if(!(permissions.indexOf("ADD_PATIENT") > -1)){
      navigate('/')
  }

  if(state !== null){
    const patientDetail = async e =>{
      try{
     await app.get(`/patient/${state}`).then(res=>{
      setInputs(res.data)
      
     })
      }catch(err){}
    }
    patientDetail()
  }
  const loadcountry = async e=>{
    try{
    const getCountry = await app.get('/country')
           setCountry(getCountry.data);
    }
    catch(err){
showToastMessage(err, 'error')
    }
  }
  const loadState =async e =>{
    try{
          const getStates = await app.get('/state')
        setStates1(getStates.data);
     
  }catch(err){
       setMsg(err.message)
      }
  }
  loadState()
  loadcountry()
 
  const loadInfo = async () =>{
    try{
        await app.get('/info').then(res=>{
            setData(res.data)
           
          }).catch(err=>{
          
          })
    }
    catch(err){
showToastMessage(err, 'error')
    }
}
loadInfo();
const loadPatient = async e =>{
  await app.get(`/filterPrincipal/${name}/`)
    .then(res =>{
     setPatient(res.data);
    })
    .catch(err=>{
 //showToastMessage('Error occured while loading patients' + err, 'error')
    })
  
}
loadPatient();
loadInsurance()
const service = async e =>{
  try{
  await app.get('/service').then(res=>{
    datas = (res.data).map((item)=>{
		     return Object.assign({
			label: item.name,
			value: item.id })
        })
        setServices(datas)
     })
   
  }catch(err){
   }
}

service()
  }, [permissions, name])

  const handleAmount = async(value, e) =>{
    await app.get(`/service/${value}`).then(op=>{
      setAmt(op.data.price)
      setservice_name(op.data.name)
      setServiceGroup(op.data.type)
      setservice_id(value)
    })
    
    }
  
  const loadRegion =async e =>{
    try{
        const countryId = e.target.value
        const getRegions = await app.get(`/region/country/${countryId}`)
        setRegion(getRegions.data);
     
  }catch(err){
       setMsg(err.message)
      }
  }
  //===============load states of origin===========
  const loadStates =async e =>{
    try{
        const regionId = e.target.value
        const getStates = await app.get(`/state/region/${regionId}`)
        setStates(getStates.data);
     
  }catch(err){
       setMsg(err.message)
      }
  }
  //===============load lga of origin===========
  const loadLgas =async e =>{
    try{
        const stateId =  e.target.value
        const getLgas = await app.get(`/lga/state/${stateId}`)
        setLgas(getLgas.data);
     
  }catch(err){
       setMsg(err.message)
      }
  }
 

  const handleValues = async e =>{
    setName(e.target.value)
  }


  const capture = useCallback(() => {
    const imageSrc  = webcamRef.current.getScreenshot();
     setFile(b64toBlob(imageSrc.split("base64,")[1]))
      setImgUrl(URL.createObjectURL(b64toBlob(imageSrc.split("base64,")[1])))
    
    setwebcamImg(false)
  }, [webcamRef]);

  const showCamera = async e =>{
    setwebcamImg(true)
  }
  const DoshowCamera = async e =>{
    setwebcamImg(false)
   
  }

  const b64toBlob = (b64Data, contentType='image/png', sliceSize=512) => {
    const byteCharacters = atob(b64Data);
    const byteArrays = [];
  
    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      const slice = byteCharacters.slice(offset, offset + sliceSize);
  
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
  
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }
      
    const blob = new Blob(byteArrays, {type: contentType});
    return blob;
  }

//====================================
const loadItem = async( e)  =>{
  try{ 
      const value = document.getElementById('insurance_id').value
        await app.get(`/gifship/${value}`).then(res=>{
             setGifship(res.data);
         }).catch(err=>{
             showToastMessage(err, 'error')
         })
          
     }catch(err){
         showToastMessage('Internal error occured ...' + err, 'error')
         }
         
     }
  const handleChangeGifship = async e =>{
 try{
        const itemTypeId = e.target.value 
        await app.get(`/gifshipLists/${itemTypeId}`).then(res=>{
            setGifshipType(res.data);
        }).catch(err=>{
            showToastMessage(err, 'error')
        })
         }catch(err){
         showToastMessage('Internal error ...', 'error')
        }
        
    }
    const loadGifshipTypePkg =async e =>{
      try{
          const id = e.target.value
          const gifshipPackageIds = await app.get(`/gifshipPackageList/${id}`)
          setGifshipPkgs(gifshipPackageIds.data);
    }catch(err){
         setMsg(err.message)
        }
    }

     const loadItemType = async e =>{
     try{
            const itemTypeId = e.target.value 
            await app.get(`/gifshipLists/${itemTypeId}`).then(res=>{
                setGifshipType(res.data);
            }).catch(err=>{
                showToastMessage(err, 'error')
            })
             }catch(err){
             showToastMessage('Internal error ...', 'error')
            }
            
        }
        
    const loadInsurance = async ()=>{
      const insurance = await app.get('/insurance/').then(res=>{
        setInsurances(res.data)
      }).catch(err=>{

      })

    }
    const loadHmos = async e =>{
        try{
           const insurance_id = document.getElementById('insurance_id').value
           const gifshipId = document.getElementById('gifshipId').value
           const gifshipTypeId = document.getElementById('gifshipTypeId').value
           const gifshipPackageId = document.getElementById('gifshipPackageId').value
       
        await app.get(`/hmo/${insurance_id}/${gifshipId}/${gifshipTypeId}/${gifshipPackageId}`).then(res=>{
            setHmo(res.data)
        })
        }catch(err){}
    }
    const loadPlan = async e =>{
      try{
        const insurance_id = document.getElementById('insurance_id').value
        const gifshipId = document.getElementById('gifshipId').value
        const gifshipTypeId = document.getElementById('gifshipTypeId').value
        const gifshipPackageId = document.getElementById('gifshipPackageId').value
     const  hmo_id = document.getElementById('hmo_id').value
     await app.get(`/hmoplan/${insurance_id}/${gifshipId}/${gifshipTypeId}/${gifshipPackageId}/${hmo_id}`).then(res=>{
     setplan(res.data)
     })
      }catch(err){

      }
    }
    const goback = ()=>{
      history.back();
    }
 return (
    <DocsExample add='Inpatient Information'>
    
       <DocsExample add="Capture Image">
        <CCardText>Make sure you take Image before clicking submit</CCardText>
        <CCard>
          
        <CCardBody>
      
        <CRow>
        <CCol xl={4} xs={12} style={{textAlign:'left'}}>
            <img className="uploadImg" alt="" src={imgurl ? imgurl: `${baseURLStatic}${inputs.photo}`}  style={{height:'120px'}}  id="cxfileimg" />
            
           { webcamImg && <div style={{margin: '1px'}}>
           <Webcam
            height={200}
            width={200}
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}  
                 />
          
                 
             </div>
}   
              
          </CCol>
          <CCol xl={4} xs={12}>
          <CFormLabel></CFormLabel>
          </CCol>
          </CRow>
        <CRow>
          
          <CCol xl={4} xs={12}>{!webcamImg?
            <Button onClick={showCamera} style={{color:'green'}}>Camera</Button>:
           <>
            <Button onClick={DoshowCamera} >Cancel</Button>
            <Button onClick={capture}>Capture</Button>
           </>
            
            }
          </CCol>
          {!webcamImg?
          <CCol xl={4} xs={12}>
            <CFormInput type='file'
            onChange={e =>{
              setFile(e.target.files[0])
              setImgUrl(URL.createObjectURL(e.target.files[0]));
            }}
            name='photo' style={{alignContent:'baseline'}} />
          </CCol>
          :''}
        </CRow>
      
        </CCardBody>
        
        </CCard>
        </DocsExample>
        
      <DocsExample add='Basic Information'>
       <CCard>
        <CCardBody>
      <CContainer style={{background: 'white'}}>
     
        <CRow>
          <CCol xl={12} xs={12}>
            {ids.id===undefined?  <CFormLabel style={{fontSize:20, fontWeight:'bold'}}>HOSPITAL ID: 
             {' '} {inputs?.hospital_id}</CFormLabel> : <CFormLabel style={{fontSize:20, fontWeight:'bold'}}>HOSPITAL ID: 
             {' '} {ids.hospital_id}</CFormLabel>}
          </CCol>
        </CRow>
       <CCardText style={{color:'red'}}>Fill the form correctly before clicking on submit. All fields are important but it will not restrict from submitting.</CCardText>
        <CRow>
        <CCol xs={12} xl={2}>
          <label>Title</label>
          <CFormSelect type="text"  name="title" id="title" value={inputs?.title}>
            <option>MR</option>
            <option>MRS</option>
            <option>MIS</option>
            <option>SISTER</option>
            <option>BROTHER</option>
            <option>DR</option>
            </CFormSelect>
        </CCol>
<CCol xs={12} xl={4}>
<label>Surname</label>
<CFormInput type="text" onChange={handleChanges} value={inputs?.firstname} name="surname" />
</CCol>
<CCol xs={12} xl={3}>
    <label>Othername</label>  
<CFormInput type="text" name="lastname" value={inputs?.lastname} onChange={handleChanges} placeholder="" />
        
</CCol>
<CCol xs={12} xl={3}>
<label>Middlename</label>  
<CFormInput type="text" name="middlename" value={inputs?.middlename} onChange={handleChanges} />
</CCol>
</CRow>

<CRow>
<CCol xs={12} xl={4}>
<label>Gender</label>
<CFormSelect  name="gender" id='gender' value={inputs?.gender} onChange={handleChanges}>
  <option disabled>--select--</option>
<option value={'Male'}>Male</option>
<option value={'Female'}>Female</option>
<option value={'Other'}>Other</option>
  </CFormSelect>
</CCol>
<CCol xs={12} xl={4}>
    <label>Date of Birth</label>  
<CFormInput type="date" value={moment(inputs?.dob).format('YYYY-MM-DD')} name="dob" onChange={handleChanges} />
        
</CCol>
<CCol xs={12} xl={4}>
<label>Mobile</label>
<CFormInput type="number" name="phone" value={inputs?.phone}  onChange={handleChanges} />
</CCol>
</CRow>

<CRow>
<CCol xs={12} xl={4}>
<label>Email Address</label>
<CFormInput type="email" name="email" value={inputs?.email} onChange={handleChanges} />
</CCol>
<CCol xs={12} xl={4}>
    <label>Religion</label>  
<CFormSelect name="religion" id='religion' value={inputs?.religion} onChange={handleChanges}>
<option disabled>--select--</option>
<option value={'Christain'}>Christain</option>
<option value={'Islam'}>Islam</option>
<option value={'Other'}>Other</option>
  </CFormSelect>
        
</CCol>
<CCol xs={12} xl={4}>
<label>Alternative Mobile</label>  
<CFormInput type="number" name="alt_phone" value={inputs?.alt_phone} onChange={handleChanges}/>
</CCol>
</CRow>
<CRow>
<CCol xs={12} xl={4}>
<label>Marital Status</label>
<CFormSelect  name="marital_status" value={inputs?.marital_status} onChange={handleChanges} id='marital_status'>
<option disabled>--select--</option>
<option value={'Married'}>Married</option>
<option value={'Single'}>Single</option>
<option value={'Divoice'}>Devoice</option>
<option value={'Other'}>Other</option>
  </CFormSelect>
</CCol>
<CCol xs={12} xl={4}>
    <label>Country</label>  
<CFormSelect type="text" name="country" id='country' value={inputs?.country} onChange={handleChanges} onBlur={loadRegion}>
<option value={0} disabled>--select--</option>
      { 
      country.length === 0?'': country.map((item)=>(
        <option value={item.id}>{item.code + ' - ' + item.name} </option>
      ))
      }
</CFormSelect>  
</CCol>
<CCol xs={12} xl={4}>
<label>Region</label>  
<CFormSelect type="text" name="region" id='region' value={inputs?.region}  onChange={handleChanges} onBlur={loadStates}>
<option value={0} disabled selected>--select--</option>
      { 
      regions.length===0?'':regions.map((item)=>(
        <option value={item.id}>{item.name} </option>
      ))
      }
</CFormSelect>  
</CCol>
</CRow>
<CRow>
<CCol xs={12} xl={4}>
<label>State of Origin</label>
<CFormSelect name="stateoforigin" id='stateoforigin' value={inputs?.state1} onChange={handleChanges}>
<option value={0} disabled selected>--select--</option>
      { 
      states1.length===0?'':states1.map((item)=>(
        <option value={item.id}>{item.name} </option>
      ))
      }
      
  </CFormSelect>
</CCol>

<CCol xs={12} xl={4}>
    <label>State of Resident</label>  
<CFormSelect name="state" id='state' value={inputs?.state} onChange={handleChanges} onBlur={loadLgas}>
<option value={0} disabled selected>--select--</option>
{ 
      states.length===0?'':states.map((item)=>(
        <option value={item.id}>{item.name} </option>
      ))
      }
  </CFormSelect>
        
</CCol>

<CCol xs={12} xl={4}>
<label>LGA of Resident</label>  
<CFormSelect  name="lga" value={inputs?.lga} onChange={handleChanges}>
<option value={0} disabled>--select--</option>
      { 
      lgas.length===0?'':lgas.map((item)=>(
        <option value={item.id}>{item.name} </option>
      ))
      }
  </CFormSelect>
</CCol>
</CRow>


       </CContainer>
       </CCardBody>
       <CCardFooter></CCardFooter>
       </CCard>
       </DocsExample>
       {/** 
       <DocsExample add='Medical Info'>
        <CCard>
          <CCardBody>
        <CContainer style={{backgroundColor:'white'}}>
          <CRow>
            <CCol xl={6}>
              <CFormSelect name='bloodtype' label='Blood Type'  id='bloodtype' >
                <option value={null}>Unknown</option>
              <option value={'A'}>A</option>
              <option value={'B'}>B</option>
              <option value={'AB'}>AB</option>
              <option value={'O'}>O</option>
              
              </CFormSelect>
            </CCol>
            <CCol xl={6}>
              <CFormSelect name='rhfactor' label='Rh Facor'  id='rhfactor' >
                <option value={null}>Unknown</option>
                <option value={'Positive'}>Positive</option>
              <option value={'Negative'}>Negative</option>
              
             </CFormSelect>
            </CCol>
          </CRow>
               <CRow>
            <CCol xl={6}>
              <CFormInput name='weight' type='number' defaultValue={0} label='Weight'  id='weight' />
              
            </CCol>
            <CCol xl={6}>
              <CFormInput name='height' defaultValue={0} type='number' label='Height'  id='height' />
            </CCol>
          </CRow>
        </CContainer>
        </CCardBody>
        <CCardFooter></CCardFooter>
        </CCard>
        
       </DocsExample>
  */}
      <DocsExample add='Home Address'>
        <CCard>
          <CCardBody>
      <CContainer style={{background: 'white'}}>
        <CRow>
<CCol xs={12} xl={6}>
<label>Home Address</label>
<CFormTextarea name="address" id='address' value={inputs?.address} onChange={handleChange}></CFormTextarea>
</CCol>
<CCol xs={12} xl={6}>
    <label>Occupation</label>  
<CFormInput type="text" name="occupation" id='occupation' value={inputs?.occupation} onChange={handleChange} />
        
</CCol>
</CRow>

<CRow>
<CCol xs={12} xl={6}>
<label>Next of Kins' Name</label>  
<CFormInput type="text" name="next_of_kin_name" value={inputs?.next_of_kin_name} id='next_of_kin_name' onChange={handleChange} />
</CCol>

<CCol xs={12} xl={6} >
<label>Next of kins Home address</label>
<CFormTextarea name='next_of_kin_address' value={inputs?.next_of_kin_address} id='next_of_kin_address' onChange={handleChange}></CFormTextarea>
</CCol>
</CRow>

<CRow>
<CCol xs={12} xl={6}>
    <label>Next of Kins Phone</label>  
<CFormInput type="number" max={11} maxLength={11} name="next_of_kin_phone" id='next_of_kin_phone' value={inputs?.next_of_kin_phone} onChange={handleChange} />
        
</CCol>


<CCol xs={12} xl={6}>
<label>Relation to Next of Kins</label>
<CFormSelect type="type" name="next_of_kin_relationship" id='next_of_kin_relationship' value={inputs?.next_of_kin_relationship} onChange={handleChange} >
  <option value={'Son'}>Son</option>
  <option value={'Duaghter'}>Duaghter</option>
  <option value={'Brother'}>Brother</option>
  <option value={'Sister'}>Sister</option>
  <option value={'Wife'}>Wife</option>
  <option value={'Husband'}>Husband</option>
  <option value={'Other'}>Other</option>
  </CFormSelect>
</CCol>
</CRow>
       </CContainer>
       </CCardBody>
       <CCardFooter></CCardFooter>
       </CCard>
       </DocsExample>
      <DocsExample add='Insurance Information'>
        <CCard>
          <CCardBody>
      <CContainer style={{background: 'white'}}>
        <CRow>
          <CCol xl={6} xs={12}>
         <em style={{color:'red'}}>For Insurance, switch on the button...</em> 

     <Switch
    
       color="primary"
       size="small"
       name="has_insurance"
       id='has_insurance'
       onChange={() => setStatusState(prevCheck => !prevCheck) }
       value={statusState}
       checked={!!statusState}
    />   
    
<br />

          </CCol>
       
        </CRow>
       
       
       {(statusState)? 
       <>

 
            <CRow>

           <CCol xs={12} xl={6}>
            <br />
            <label>Insurance Type</label>
            <CFormSelect name="insurance_id" onChange={handleChange} onBlur={loadItem} id='insurance_id' value={inputs.insurance_id}>
            <option value={0} disabled selected>--select--</option>
        {
            insurances.length===0? '': insurances.map((item)=>(
            <option key={item.id} selected={item.insurance_id === item.id ?'selected': ''} value={item.id}>{item.description}</option>
            ))
        }
              </CFormSelect>
            </CCol>
        
           

  <CCol xl={6} xs={12}>
     <br />
  <label>Sub</label>
            <CFormSelect name="gifshipId" onChange={handleChangeGifship} id='gifshipId'  onBlur={loadItemType} value={inputs.gifshipId}> 
                    <option value={0} disabled selected>--select--</option>
                    {
                        getGifship.length===0? '': getGifship.map((item)=>(
                        <option key={item.id} selected={item.gifshipId === item.id ?'selected': ''} value={item.id}>{item.name}</option>
                        ))
                    }
                    </CFormSelect>
         </CCol>
         </CRow>
         <CRow>
  <CCol xl={6} xs={12}>
  <label>Sub-type</label>
       <CFormSelect name="gifshipTypeId" onBlur={loadGifshipTypePkg} id='gifshipTypeId' value={inputs.gifshipTypeId}>
             <option value={0} disabled selected>--select--</option>
             {
                 getGifshipType.length === 0? '': getGifshipType.map((item)=>(
                 <option key={item.id} selected={item.gifshipTypeId === item.id ?'selected': ''}  value={item.id}>{item.name}</option>
                 ))
             }
             </CFormSelect>
  </CCol>

<CCol xl={6} xs={12}>
        <label htmlFor="code">Organization</label> 
        <CFormSelect  name="gifshipPackageId"  id='gifshipPackageId' value={inputs.gifshipPackageId} onBlur={loadHmos}>
        <option value={0} >--select--</option>
       {
       
        fifshipPkgs.map((item)=>{
        
        return(
        <option value={item.id} key={item.id} selected={inputs.gifshipPackageId ===item.id? 'selelected':''}>{item.name} </option>
      )})
      }
       </CFormSelect>
     </CCol>
     </CRow>
      <CRow>
      <CCol xl={6}>
<label>Hmo</label>
<CFormSelect  name="hmo_id" value={inputs?.hmo_id} id='hmo_id' onBlur={loadPlan}>
        <option value={0} >--select--</option>
       {
       
        hmo.map((item)=>{
        
        return(
        <option value={item.id} key={item.id} selected={inputs.hmo_id ===item.id? 'selelected':''}>{item.hmo_num} - {item.name} </option>
      )})
      }
       </CFormSelect>
      </CCol>
            <CCol xl={6}>
         HMO Plan
         <CFormSelect name="plan" id='plan' value={inputs.plan} onChange={handleChange}>
          {
            plan.length ===0? '': plan.map((item)=>{
              return(
             <option value={item.plan}>{item.plan}</option>
              )
            })
          }
         </CFormSelect>
         </CCol>
    </CRow>
    <CRow>
      <CCol >
        <label>Enrollee Number</label>
        <CFormInput type='text' name='enrollee_number' id='enrollee_number' />
      </CCol>
    </CRow>
    <CRow>
      <CCol >
      </CCol>
    </CRow>
</>
: ''}
 <CRow>

          <CCol xl={6}>
            <br />
<label>Patient Type</label>
<CFormSelect name='patient_type' id='patient_type' onChange={showDependant}>
  <option value={'patient'}>Principal</option>
  {(statusState)? <option value={'dependant'}>Dependant</option>: ''}
</CFormSelect>
          </CCol>
  <CCol xl={6}>
    
  </CCol>
        </CRow> 
{show ? 

<CRow>
       <CCol xl={6}>

            <label>Principal</label>
            <CFormInput  name='principal_id' list='lists' id='principal_id' variant="standard" onChange={handleValues} />
            <datalist id='lists' >
              {
                patient.map((item)=>(
                  <option value={item.id + ' ' + item.hospital_id + ' ' + item.firstname + ' ' + item.lastname} />
                ))
              }
            </datalist>
          
          </CCol>
<CCol xs={12} xl={6}>
    <label> Relation to Principal</label>  
<CFormSelect name="relationship_to_principal" value={inputs.relationship_to_principal} id='relationship_to_principal'>
  <option disabled>--select--</option>
<option value={'Son'}>Son</option>
<option value={'Daughter'}>Duaghter</option>
<option value={'Wife'}>Wife</option>
<option value={'Father'}>Father</option>
<option value={'Mother'}>Mother</option>
<option value={'Husband'}>Husband</option>
<option value={'Other'}>Other</option>
  </CFormSelect>
        
</CCol>
</CRow>
: ''}
</CContainer>
</CCardBody>
<CCardFooter></CCardFooter>
</CCard>
</DocsExample>
{(statusState)?'':
<DocsExample add='Registration Fee'> 
  <CCard>
    <CCardBody>
      <CRow>
      <CCol xl={6} xs={12}>
      <label>Registration Fee</label>
           <Select
            options={services}
            onChange={opt => handleAmount(opt.value)}
                        />

          </CCol>
          <CCol xs={12} xl={6}>
        <label>Amount</label>
       <CFormInput type='hidden' name='amount' value={amt} id='amount'  />
         <CFormInput  defaultValue={0} value={formatCurreny.format(amt)}  readOnly />
       <CFormInput name='service_name' id='service_name' value={service_name} type='hidden' />
        </CCol>
    </CRow>
</CCardBody>
<CCardFooter></CCardFooter>
</CCard>
</DocsExample>
}
<CRow>
       <CCol xs={12}  xl={6}>
       <br />
       { (permissions.indexOf("ADD_PATIENT") > -1 && (state === null))? 
         <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={(e) => handleSubmit(e)
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Submit</span>
        </LoadingButton>
       </Stack>  :  <Goback url='/patient' /> 
       }
       
       </CCol>
       </CRow>
    </DocsExample>
  );
}