import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { formatCurreny } from '../../components/formatCurrency';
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
const NlISTServiceMapRem = () =>{
       const [Service, setService] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
       const [arrData, setArrData] = useState([])
       const [checked, setChecked] = useState([])
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [chartofaccount, setChartofaccount] = useState([])
  
    //===================================
    const [open, setOpen] = React.useState(false);
    const handleClickOpen = () => {
      setOpen(true);
    };
  
    const handleClose = () => {
      setOpen(false);
    };
    //---------------------------------

useEffect(()=>{
const loadItem = async e =>{
 try{ 
	setLoading(true)
       await app.get(`/nhisservice/list/incl/1/${startIndex}/${per_page}`)
       .then(res=>{
        setService(res.data.res)
        setData(res.data)
        setLoading(false)
       })
       .catch(err=>{
        showToastMessage('Unable to load data, reasons:'+err, 'error')
       })
       
    }catch(err){
         showToastMessage('Unable to load data, reason:'+ err, 'error')
        }
        
    }

    const loadChart = async e =>{
      await app.get('/chart/of/account/getChartofaccount')
    .then(res =>{
     setChartofaccount(res.data);
    })
    .catch(err=>{

    })

  }
  loadChart()
  loadItem() 
         //===============================
if(!(permissions.indexOf("VIEW_MAP_NSERVICE") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate])
  //=====================================

  
  const handleChange = async (e, value) => {
    setPage(value);
        await app.get(`/nhisservice/list/incl/1/${page}/${per_page}`)
       .then(res=>{
        setService(res.data.res)
        setData(res.data)
       })
       .catch(err=>{
        showToastMessage('Unable to load data, reason:'+err, 'error')
       })
    };
     const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: Service.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ),
};
const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? datas.nodes.map((c) => c.nservice_id) : []);
};

const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.nservice_id]: prevChecked.filter((item) => item !== c.nservice_id));
};

const handleChecked = async e =>{
  
  try{
      var permlist = document.getElementById('permlist').value;
      var arr = [];
      arr = permlist.split(',')
      if(permlist === ''){
        showToastMessage('No selection found, please tick atleast one item to continue', 'error')
      }
      else{
         setArrData(arr)
            handleClickOpen()
            }
  }
  catch(err){
    showToastMessage('Error occured: ' + err, 'error')
  }
}
const handleSubmit = async e =>{
  try{
 const   tablename = 'NhisService';
    await app.delete(`/mapping/bulk/delete/${tablename}/${arrData}`).then(res =>{
      showToastMessage('Transaction complete, status: ' + res.statusText, 'success')
      handleClose()
     navigate('/nhis/service/mappings/')
    }).catch(err=>{
      showToastMessage(err, 'error')
    })
    //--------------------------
   }
  
  catch(err){
    showToastMessage(err, 'error')
  }
}

    return (
      <>
       <div>
    <form className='validateForm'>
     
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Mapping the selected items to the account.</DialogTitle>
        <DialogContent>
          <DialogContentText>
          Please are sure you want to disassociate the selected item from the mapped list?
          </DialogContentText>
        
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogActions>
      </Dialog>
      </form>
    </div>
    
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LISTS OF MAPPED NHIS SERVICES</strong>
          </CCardHeader>
          <CCardBody>
          <p className="text-medium-emphasis small">
            Select the list below and click here to remove the selected Services from account mapping ...<button onClick={handleChecked} style={{backgroundColor:'red', color:'white'}}>Remove now</button> |
              <Link  to={'/nhis/service/mappings/'}>Go back</Link>
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by Service name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
            <DocsExample href={'Service/add/' + arrData} add="Service LIST">
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === datas.nodes.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
       <CTableHeaderCell>Code</CTableHeaderCell>
       <CTableHeaderCell>Name</CTableHeaderCell>
	   <CTableHeaderCell>Price</CTableHeaderCell>
       <CTableHeaderCell>Created_date</CTableHeaderCell>
       <CTableHeaderCell>Last_updated</CTableHeaderCell>
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (datas.nodes.length ===0?'':datas.nodes.map((item)=>(
            <CTableRow key={item.nservice_id}>
               <CTableDataCell><input type="checkbox" id={item.nservice_id}
                checked={checked.includes(item.nservice_id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.nservice_id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.code}</CTableDataCell>
       <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.price)}</CTableDataCell>
       <CTableDataCell>{item.createdAt}</CTableDataCell>
       <CTableDataCell>{item.updatedAt}</CTableDataCell>
       
    
       </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" />
      <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
    </Stack>
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
    
      </>  
        
       
       
    )
}

export default NlISTServiceMapRem