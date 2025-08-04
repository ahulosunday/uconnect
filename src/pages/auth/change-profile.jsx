import { Alert, Box, Modal, Stack, Typography } from '@mui/material';
import * as React from 'react';
import { Link, useNavigate } from "react-router-dom";
import app from '../../helpers/axiosConfig';
import showToastMessage from '../../components/toast';
import { AuthContext } from '../../context/authContext';
import { CButton, CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import baseURLStatic from '../../helpers/imageUrl';
import Goback from '../../components/goback';
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';

const ChangeProfile = ()=>{
    
    const [title, setTitle] = React.useState('');
    const {currentUser, permissions } = React.useContext(AuthContext);
    const [loading, setLoading] = React.useState(false)
    const [err, setErr] = React.useState('')
    const [imgUrl, setImgUrl] = React.useState("")
    const [value, setValue] = React.useState({
        id: currentUser?.id
    });
    React.useEffect(()=>{
 const loaduser = async e =>{
    await app.get(`/user/get/0/${currentUser.id}/1/0/0/0/0`).then(res=>{
        setValue(res.data)
    }).catch(err=>{
        showToastMessage('Unable to load data ...', 'error')
    })
 }
 loaduser()

    }, [])
    const handleChange = e =>{
        setValue(prev =>({ ...prev, [e.target.name] : e.target.value}))
        }
    const handleSubmit = async e =>{
try{
    await app.put('/users/change-profile/', value).then(res=>{
        showToastMessage('Update complete successfully', 'success')
    }).catch(err=>{
        showToastMessage('Update failed ...' + err, 'error')
    })

}
catch(err){
    showToastMessage('Update failed ...', 'error')
}
    }

    return (
        <CRow >
<CCol xs={12} style={{fontSize:'12px'}}>
      <CCard className="mb-12" >
        <CCardBody>
          
          <DocsExample add="EDIT PROFILE"> 
       <form className="change-profile">
        <CRow style={{alignItems:'flex-end'}}>
        <CCol xs={12} xl ={6}> 
        <img height={60} width={60}  src={ imgUrl? imgUrl : `${baseURLStatic}${currentUser?.imgurl}`} />
        </CCol>
        </CRow>
       <CRow>
       <CCol xs={12} xl ={6}>
       Surname
     <CFormInput type="text" name="surname" placeholder="Surname" value={value.surname} onChange={handleChange}  />
       </CCol>
       <CCol xs={12} xl ={6}>
       Othername
      <CFormInput type="text" name="othername" placeholder="Othername" value={value.othername} onChange={handleChange} />
       </CCol>
       </CRow>
      <CRow>
      <CCol xs={12} xl ={6}>
      Phone
      <CFormInput type="text" name="phone" placeholder="phone" value={value.phone} onChange={handleChange} />
      </CCol>
      <CCol xs={12} xl ={6}>
      Email Address
      <CFormInput type="text" name="email" placeholder="email" value={value.email} onChange={handleChange} />
      </CCol>
      </CRow>
      <CRow>
      <CCol xs={12} xl ={6}>
      UIID
      <CFormInput type="text"  name="uiid" readOnly placeholder="uiid" value={value.uiid} onChange={handleChange} />
      </CCol>
      <CCol xs={12} xl ={6}>
      Username
      <CFormInput type="text" name="username" readOnly placeholder="username" value={value.username} onChange={handleChange} />
      </CCol>
      </CRow>
    <CRow>
    <CCol xs={12} xl ={6}>
    <br />
        {permissions.indexOf("EDIT_USER") > -1? 
     <Stack direction="row" spacing={1}> <LoadingButton size="small"
        onClick={(e) => handleSubmit()
        }
        endIcon={<SendIcon />}
        loading={loading}
        loadingPosition="end"
        variant="contained"
      >
        <span>UPDATE</span>
      </LoadingButton>       
      <Goback url='/' />
        </Stack>  :  <Goback url='/' />}
    </CCol>
    </CRow>      
         <CRow><CCol>{err}</CCol></CRow>
       </form>
</DocsExample>
</CCardBody>
</CCard>
</CCol>
</CRow>
     
  )

}
export default ChangeProfile;