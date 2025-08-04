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
const NListInvestigationMap = () =>{
       const [investigation, setinvestigation] = useState([]);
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
       await app.get(`/nhis/investigation/ext/0/${startIndex}/${per_page}`)
       .then(res=>{
        setinvestigation(res.data.res)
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
if(!(permissions.indexOf("VIEW_MAP_NINVESTIGATION") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate])
  //=====================================

  
  const handleChange = async (e, value) => {
    setPage(value);
        await app.get(`/nhis/investigation/ext/0/${page}/${per_page}`)
       .then(res=>{
        setinvestigation(res.data.res)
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
  nodes: investigation.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ),
};
const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? datas.nodes.map((c) => c.ninvestigation_id) : []);
};

const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.ninvestigation_id]: prevChecked.filter((item) => item !== c.ninvestigation_id));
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
      const obj = arr.map((mappingcode, index)=>{
        return Object.assign({
          mappingcode,
          tablename: 'NhisInvestigation'
        })
      })
            setArrData(obj)
            handleClickOpen()
            }
  }
  catch(err){
    showToastMessage('Error occured: ' + err, 'error')
  }
}
const handleSubmit = async e =>{
  try{
   var chart_of_account_id = document.getElementById('chart_id').value;
 
   if(chart_of_account_id ===''){
    showToastMessage('Account selected is not found ...', 'error')
   
   }
   else{
    const obj2 = arrData.map((item)=>{
     var arr = []
     arr = chart_of_account_id.split(' ');

      return Object.assign({
        chartofaccount_id: arr[0],
        mappingcode: item.mappingcode ,
        tablename: item.tablename,
        userid: currentUser.id
      })
    })
    await app.post('/mapping/bulk/add', obj2).then(res =>{
      showToastMessage('Transaction complete, status: ' + res.statusText, 'success')
      handleClose()
      navigate('/nhis/investigation/mappings/view')
    }).catch(err=>{
      showToastMessage(err, 'error')
    })
    //--------------------------
   }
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
            Please select the account you want to map the items to:
          </DialogContentText>
        
        <input type="text" list="chart_of_account_id" id="chart_id"  style={{width: '100%', borderTop:'none'}} />
<datalist id="chart_of_account_id">
{chartofaccount.map((item)=>(
<option key={item.id} id={item.id} value={item.id + ' ' + item.accountCode + ' ' + item.name} />
))}
</datalist>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Continue</Button>
        </DialogActions>
      </Dialog>
      </form>
    </div>
    
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LISTS OF NHIS INVESTIGATIONS</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              Select the list below and click here to map the selected Nhis investigation to account ... <button onClick={handleChecked}>Do map now</button> | 
              <Link to={'/nhis/investigation/mappings/view'}>View mapped Nhis Investigation</Link>
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by investigation name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
            <DocsExample href={'investigation/add/' + arrData} add="investigation LIST">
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
            <CTableRow key={item.ninvestigation_id}>
               <CTableDataCell><input type="checkbox" id={item.ninvestigation_id}
                checked={checked.includes(item.ninvestigation_id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.ninvestigation_id}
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

export default NListInvestigationMap