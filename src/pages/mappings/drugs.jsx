import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
import DeleteIcon from '@mui/icons-material/Delete';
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
import { formatCurreny } from '../../components/formatCurrency';
import CustomizedTreeViewDialog from '../chart_of_account/chartDialog';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
const ListDrugMap = () =>{
       const [drug, setDrug] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
       const [arrData, setArrData] = useState([])
       const [checked, setChecked] = useState([])
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [chartofaccount, setChartofaccount] = useState([])
    const location = useLocation()?.state
    const [getInvs, setInvs] = useState([])
    const [canAdd, setcanAdd]= useState(false)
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
       await app.get(`/drug/list/ex/${startIndex}/${per_page}/`)
       .then(res=>{
        setDrug(res.data.res)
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
const getInv = async() =>{
  await app.get(`/inventory/`).then(res=>{
    setInvs(res.data)
  }).catch(err=>{

  })
}
    const loadChart = async e =>{
      await app.get('/chart/of/account/getChartofaccount/lookup/0')
    .then(res =>{
     setChartofaccount(res.data);
    })
    .catch(err=>{

    })

  }
  loadChart()
  loadItem() 
getInv()
         //===============================
if(!(permissions.indexOf("VIEW_MAP_DRUG") > -1) || !currentUser){
  navigate('/')
}

const load = e =>{
  if(permissions.indexOf("ADD_DRUG") > -1){
    setcanAdd(true) 
  }
  }
  load()
//----------------------------------------
if(location !== null){ 
  const loadme = async e =>{
  try{
      var permlist = document.getElementById('permlist').value;
      var arr = [];
      arr = permlist.split(',')
      if(permlist === ''){
        showToastMessage('No selection found, please tick atleast one item to continue', 'error')
      }
      else{
      const obj = arr.map((mappingcode, index)=>{
        return Object.assign({
          mappingcode,
          tablename: 'Drug'
        })
      })
   if(location ===''){
    showToastMessage('Account selected is not found ...', 'error')
   
   }
   else{
    if(obj.length !== 0 || location !== null ){
    const obj2 = obj.map((item)=>{
      return Object.assign({
        chartofaccount_id: location, //arr[0],
        mappingcode: item.mappingcode ,
        tablename: item.tablename,
        userid: currentUser.id
      })
    }) 
    await app.post('/mapping/bulk/add', obj2).then(res =>{
     
      showToastMessage('Transaction complete, status: ' + res.statusText, 'success')
      handleClose()
     navigate('/drug/mappings/view')
    }).catch(err=>{
      showToastMessage(err, 'error')
    })
  }
    //--------------------------
   }
  
 }
  }
  catch(err){
    showToastMessage('Error occured: ' + err, 'error')
  }
}
loadme()
}
//-----------------------------------------
  }, [permissions, currentUser, navigate, location])
  //=====================================

  const handleChange = async (e, value) => {
    setPage(value);
        await app.get(`/drug/list/ex/${page}/${per_page}`)
       .then(res=>{
        setDrug(res.data.res)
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
  nodes: drug.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ),
};
const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? datas.nodes.map((c) => c.id) : []);
};

const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
};

const handleChanges = async e =>{
  
}
    return (
      <>
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'aliceblue'}}>
            <strong style={{color:'black'}}>LISTS OF DRUGS</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              Select the list below and click here to map the selected drugs to account ...  
                <CustomizedTreeViewDialog url={'/drug/mappings/'} /> |
              <Link  to={'/drug/mappings/view/'} >View mapped items </Link>
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by drug name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
            <DocsExample href={'drug/add/'} add="DRUG LIST" showAdd={canAdd}>

            <CFormSelect name='inv_id' onChange={handleChanges} >
              <option value={0}>--select--</option>
              {
                getInvs.map((item)=>{
                  return ( <option value={item.id}>{item.name}</option>)
                })
              }
              </CFormSelect>
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === datas.nodes.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
       <CTableHeaderCell>Code</CTableHeaderCell>
       <CTableHeaderCell>Name</CTableHeaderCell>
       <CTableHeaderCell>Type</CTableHeaderCell>
       <CTableHeaderCell>NHIS?</CTableHeaderCell>
	      <CTableHeaderCell>Created_date</CTableHeaderCell>
       <CTableHeaderCell>Last_updated</CTableHeaderCell>
       <CTableHeaderCell></CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (datas.nodes.length ===0?'':datas.nodes.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.code}</CTableDataCell>
       <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{item.type}</CTableDataCell>
       <CTableDataCell>{item.is_available_for_nhis === 1? 'YES': 'NO'}</CTableDataCell>
       <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>
                     {(permissions.indexOf("EDIT_DRUG") > -1) ?
                    <Link to={'/drug/add'} state={item.id} title='edit '><FiPauseCircle /></Link> : ''} |
                     {(permissions.indexOf("DELETE_DRUG") > -1) ?
                     <Link to={'/delete'}  state={item.id +'&/drug/mappings/&/drug/update/'} style={{color:'red'}} title='delete '><DeleteIcon /></Link>:''}
                     </CTableDataCell>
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

export default ListDrugMap