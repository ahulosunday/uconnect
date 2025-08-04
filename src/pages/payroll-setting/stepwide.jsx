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


const Stepwide = () =>{
  const [visibe, setVisible] = useState(false)
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [inputs, setInputs]= useState({scale: '', level:'', steps: '',psdetail: '', amount: 0, psection:'', entityid: currentUser.id})
  const [data, setData] = useState([])
  const [datas, setDatas] = useState([])
  const [scale, SetScale] = useState([])
  const [level, setLevel ] = useState([])
  const [step, setStep ] = useState([])
  const [psdetail, SetPsdetail] = useState([])
  useEffect(()=>{
    if(!(permissions.indexOf("ADD_SCALEWIDE") > -1) || !currentUser){
      navigate('/')
    }
    const listScale = async e =>{
        await app.get('/salary/list').then(res=>{
         SetScale(res.data)
        }).catch(err=>{
  
        })
      }
   

    const listAll = async e =>{
      await app.get('/item/list').then(res=>{
       setData(res.data)
      }).catch(err=>{

      })
    }
    listAll();
listScale();
    const loadAll = async e =>{
        await app.get('/stepwide/list').then(res=>{
         setDatas(res.data)
        }).catch(err=>{
  
        })
      }
      loadAll()
  }, [data])

  const lookupPsdetail = async e =>{
    const id = e.target.value
    await app.get(`/psdetail/1/${id}`).then(res=>{
     SetPsdetail(res.data)
    }).catch(err=>{

    })
  }
  const lookupLevel = async e =>{
    const id = e.target.value
    await app.get(`/level/resp/lookup/${id}/`).then(res=>{
     setLevel(res.data)
    }).catch(err =>{

    })
  }
  const lookupstep = async e =>{
    const id = e.target.value
    await app.get(`/level/resp/lookup/${id}/step/`).then(res=>{
      setStep(res.data)
    }).catch(err=>{

    })
  }
  
const handleSubmit = async e =>{
  try{
   
const id = document.getElementById('id').value 
inputs.level = document.getElementById('level').value
inputs.steps = document.getElementById('steps').value
inputs.psection = document.getElementById('psection').value
inputs.psdetail= document.getElementById('psdetail').value 
inputs.scale = document.getElementById('scale').value
inputs.amount = document.getElementById('amount').value
    if(id !== ''){
await app.put(`/stepwide/1`, ({
  id: id, 
  psection: inputs.psection,
  entityid: inputs.entityid,
  amount: inputs.amount,
  psdetail: inputs.psdetail,
  scale: inputs.scale,
  level: inputs.level,
  steps: inputs.steps
      })).then(res=>{
showToastMessage('updation complete successfully' , 'success')
}).catch(err=>{
showToastMessage('Error occured ...','error')
})
    }
    else{

   await app.post('/stepwide/add', inputs).then(res=>{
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
   
    await app.get(`/stepwide/one/${e}`).then(res=>{
document.getElementById('psdetail').value = res.data.psdetail
document.getElementById('psection').value = res.data.psection
document.getElementById('id').value = res.data.id
document.getElementById('scale').value = res.data.scale
document.getElementById('amount').value = res.data.amount
document.getElementById('level').value = res.data.level
document.getElementById('steps').value = res.data.steps
}).catch(err=>{

})
  }
  catch(err){

  }
}
const handleDelete = async e =>{
  const del = confirm('Delete this record ...?')
  if(del){
  await app.delete(`/stepwide/one/delete/${e}`).then(res=>{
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
          <DocsExample add="Level - Wide">
          
          <div id='add' > 
            <CRow>
            <CCol xl={6}>
              Salary Scale
              <CFormSelect id= 'scale'  name='scale' onChange={lookupLevel}>
              <option value={0}>--select--</option>
{
    
    scale.length === 0? '' : scale.map((item)=>{
        return(
            <option value={item.id}>{item.longname}</option>
        )
    })
}
              </CFormSelect>
              </CCol>
              <CCol xl={6}>
              Level
              <CFormSelect id= 'level'  name='level' onChange={lookupstep} >
              <option value={0}>--select--</option>
{
    
    level.length === 0? '' : level.map((item)=>{
        return(
            <option value={item.id}>{item.level}</option>
        )
    })
}
              </CFormSelect>
              </CCol>
            </CRow>
        <CRow>
        <CCol xl={6}>
              Step
              <CFormSelect id= 'steps'  name='steps' >
              <option value={0}>--select--</option>
{
    
    step.length === 0? '' : step.map((item)=>{
        return(
            <option value={item.id}>{'Step ' + item.step}</option>
        )
    })
}
              </CFormSelect>
              </CCol>
        </CRow>
             <CRow>
          <CFormInput type='hidden' id= 'id' name='id'/>
              <CCol xl={6}>
              PS Section
              <CFormSelect id= 'psection' name='psection' onChange={lookupPsdetail}>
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
              <CCol xl={6}>
              PS Detail
              <CFormSelect id= 'psdetail' name='psdetail'>
              <option value={0}>--select--</option>
{
    
    psdetail.length === 0? '' : psdetail.map((item)=>{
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
                Amount
              <CFormInput type='number' id= 'amount'  name='amount'/>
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
              <DocsExample add=" Lists">
                <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
<CTableHead>
  <CTableRow>
  <CTableHeaderCell>Salary Scale</CTableHeaderCell>
  <CTableHeaderCell> Level </CTableHeaderCell>
  <CTableHeaderCell> Step </CTableHeaderCell>
    <CTableHeaderCell>Ps Section</CTableHeaderCell>
    <CTableHeaderCell>Ps Detail</CTableHeaderCell>
    <CTableHeaderCell>Amount</CTableHeaderCell>
    <CTableHeaderCell>EditedBy</CTableHeaderCell>
    <CTableHeaderCell></CTableHeaderCell>
  </CTableRow>
</CTableHead>
<CTableBody>
  {
    datas.length ===0?'':datas.map((item)=>{
return(
  <CTableRow>
  <CTableDataCell>{item.salaryscale['longname']}</CTableDataCell>
  <CTableDataCell>{item.pyrllevel['level']}</CTableDataCell>
  <CTableDataCell>{item.steps}</CTableDataCell>
  <CTableDataCell>{item.pyrlsalary_item['name']}</CTableDataCell>
  <CTableDataCell>{item.pyrlpsdetail['name']}</CTableDataCell>
  <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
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
export default Stepwide