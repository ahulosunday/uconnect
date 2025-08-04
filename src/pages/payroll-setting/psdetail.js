import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {AuthContext} from "../../context/authContext";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import { Pagination, Stack, Table } from '@mui/material';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import DataTable from 'datatables.net-dt';
import SendIcon from '@mui/icons-material/Send';
import CreateIcon from '@mui/icons-material/Create';
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardHeader,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import { formatCurreny } from '../../components/formatCurrency';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import moment from 'moment'
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import DeleteIcon from '../../components/deleteIcon';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import LoadingButton from '@mui/lab/LoadingButton';
import Delete from '../../components/delete';


const Psdetail= () =>{
  const [visibe, setVisible] = useState(false)
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [inputs, setInputs]= useState({name: '', psection:'', entityid: currentUser.id})
  const [data, setData] = useState([])
  const [datas, setDatas] = useState([])
  useEffect(()=>{
    if(!(permissions.indexOf("ADD_SALARY_DETAIL") > -1) || !currentUser){
      navigate('/')
    }
    const listAll = async e =>{
      await app.get('/item/list').then(res=>{
       setData(res.data)
      }).catch(err=>{

      })
    }
    listAll();
    const loadAll = async e =>{
        await app.get('/psdetail/list').then(res=>{
         setDatas(res.data)
        }).catch(err=>{
  
        })
      }
      loadAll()
  }, [data])
  const handleChange = e =>{
    setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    
}
const handleSubmit = async e =>{
  try{
    const id = document.getElementById('id').value 
   const psection = document.getElementById('psection').value
const name = document.getElementById('name').value 
    if(id !== ''){
await app.put(`/psdetail/1`, {id: id, psection: psection, name: name, entityid: currentUser.id }).then(res=>{
showToastMessage('updation complete successfully' , 'success')
}).catch(err=>{
showToastMessage('Error occured ...','error')
})
    }
    else{
   await app.post('/psdetail/add', inputs).then(res=>{
showToastMessage('Added succesfully', 'success')
   }).catch(err=>{
    showToastMessage('Fail to add ...', 'error')
   })
  }
}
  catch(eer){
  
  }
}

const handleEdit = async e =>{
  try{
   
    await app.get(`/psdetail/one/${e}`).then(res=>{
document.getElementById('name').value = res.data.name
document.getElementById('psection').value = res.data.psection
document.getElementById('id').value = res.data.id
}).catch(err=>{

})
  }
  catch(err){

  }
}
const handleDelete = async e =>{
  const del = confirm('Delete this record ...?')
  if(del){
  await app.delete(`/psdetail/one/delete/${e}`).then(res=>{
showToastMessage('Deleted successfully', 'info')
  }).catch(err=>{
showToastMessage('Error delete ...', 'error')
  })
}
}
  return (
    <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
      
          <CCardBody>
          <DocsExample add="PS Details">
          
          <div id='add' >  <CRow>
          <CFormInput type='hidden' id= 'id' name='id'/>
              <CCol xs={12}>
              PS Section
              <CFormSelect id= 'psection' maxLength={12} name='psection' onChange={handleChange}>
              <option value={0}>--select--</option>
{
    
    data.length === 0? '' : data.map((item)=>{
        return(
            <option value={item.id}>{item.name}</option>
        )
    })
}
              </CFormSelect>
              </CCol>
            </CRow>
            <CRow>
              <CCol xs={12}>
              PS Details
              <CFormInput type='text' id= 'name'  name='name' onChange={handleChange} />
              </CCol>
            </CRow>
            <CRow>
              <CCol xs={12}>
                <br />
              <LoadingButton
          color="primary"
          onClick={handleSubmit}
          variant="contained"
           endIcon={<SendIcon />}
          loadingPosition="end"
        >
          <span>SUBMIT</span>
        </LoadingButton>
              </CCol>
            </CRow>
            </div>
           
            <CRow>
              <CCol xl={12}>
              <DocsExample add="PS Detail Lists">
                <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
<CTableHead>
  <CTableRow>
    <CTableHeaderCell>Ps Section</CTableHeaderCell>
    <CTableHeaderCell>Detail</CTableHeaderCell>
    <CTableHeaderCell>EditedBy</CTableHeaderCell>
    <CTableHeaderCell></CTableHeaderCell>
  </CTableRow>
</CTableHead>
<CTableBody>
  {
    datas.length ===0?'':datas.map((item)=>{
return(
  <CTableRow>
  <CTableDataCell>{item.pyrlsalary_item['name']}</CTableDataCell>
  <CTableDataCell>{item.name}</CTableDataCell>
  <CTableDataCell>{item.user.surname}</CTableDataCell>
  <CTableDataCell>
<CreateIcon style={{cursor: 'pointer'}}  onClick={()=>handleEdit(item.id)} />
|
<Link onClick={() =>handleDelete(item.id)}  ><DeleteIcon  /></Link>

  </CTableDataCell>
  </CTableRow>
)
    })
  }
 
</CTableBody>
                </CTable>
                </DocsExample>
              </CCol>
            </CRow>
          </DocsExample>
          </CCardBody>
         </CCard>
         </CCol>
         </CRow>
  );

}
export default Psdetail