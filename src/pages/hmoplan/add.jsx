import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Stack } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';



const AddPlan = () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
     const location = useLocation().state
     const [hmo, setHmo] = useState([])
   
     
    const [insurances, setInsurances] = useState([])
     const [getGifship, setGifship] = useState([]);
            const [getGifshipType, setGifshipType] = useState([]);
            const [fifshipPkgs, setGifshipPkgs] = useState([])

    const [ inputs, setInputs ] = useState({
       staff_id: 
       currentUser?.id,
    })
      
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        
    }
    const handleSubmit = async e =>{
        try{
          e.preventDefault()
          if(validateForm('validateForm') === 0){
          setLoading(true)
            inputs.hmo_id = document.getElementById('hmo_id').value
          inputs.gifshipId= document.getElementById('gifshipId').value
          inputs.gifshipTypeId = document.getElementById('gifshipTypeId').value
          inputs.gifshipPackageId = document.getElementById('gifshipPackageId').value
          inputs.insurance_id = document.getElementById('insurance_id').value
           inputs.plan = document.getElementById('plan').value
     if(location === null){
       await app.post('/hmoplan/', inputs)
       .then(res=>{
        setLoading(false)
        if(res.status=== 200) showToastMessage('One record added successfully.', 'success')
         navigate('/hmoplan/')
       })
       .catch(err=>{
        setLoading(false)
        showToastMessage('Can not perform the operation.Reaso: All fields are required' + err, 'error')
       })
    }else{
        await app.put('/hmoplan/update/', inputs).then(res=>{
            showToastMessage('Updation complete with status: ' + res.statusText, 'success')
            navigate('/hmoplan/')
        }).catch(err=>{
            showToastMessage(err, 'error')
        })
    }

          }
        }
        catch(errs){
          setLoading(false)
        showToastMessage('Operation failed with error: ', 'error')
        }
    }
useEffect( ()=>{
if(!(permissions.indexOf("ADD_HMOS") > -1)){
    navigate('/')
}
const loadEdit = async e =>{
    try{
    if(location === null){
    
    }else{
     await app.get(`/hmoplan/${location}`).then(res=>{
      setInputs(res.data)
     })
    }
    }catch(err){

    }
}
loadEdit()
loadInsurance()
}, [permissions])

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

    return (

           <CRow  >
         <CCol xs={12} style={{fontSize:'12px'}}>
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'aliceblue'}}>
            <strong style={{color:'black'}}>Add Hmo plan</strong>
          </CCardHeader>
          <CCardBody className='validateForm'>
            <DocsExample add="Plan"> 
           
            <CRow>
           <CCol xs={12} xl={6}>
            <label>Insurance Information</label>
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
  <label>Type of Insurance</label>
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
  <label>Sub-type Insurance</label>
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
<CFormSelect  name="hmo_id" value={inputs.hmo_id} id='hmo_id' onBlur={loadHmos}>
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
          <option value={'Social'}>Social</option>
         <option value={'Premium'}>Premium</option>
         <option value={'Diamond'}>Diamond</option>
         <option value={'Gold'}>Gold</option>
         <option value={'Silver'}>Silver</option>
         <option value={'Bronze'}>Bronze</option>
         <option value={'Super'}>Super</option>
         </CFormSelect>
         </CCol>
            </CRow>
            <br />
       { permissions.indexOf("ADD_HMOS") > -1? 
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
        <Goback url='/hmoplan/' />
       </Stack> :   <Goback url='/hmoplan/' /> 
       }
       
             </DocsExample>
             
        
  </CCardBody>
  </CCard>
  </CCol></CRow>
    )
}

export default AddPlan