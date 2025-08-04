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
const DependantView = () =>{
       const [dependant, setDependant] = useState([]);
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
       await app.get(`/dependant/${startIndex}/${per_page}`)
       .then(res=>{
        setDependant(res.data.res)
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
   
         loadItem() 
         //===============================
if(!(permissions.indexOf("VIEW_DEPENDANT") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate])
  //=====================================

  
  const handleChange = async (e, value) => {
    setPage(value);
        await app.get(`/dependant/${page}/${per_page}`)
       .then(res=>{
        setDependant(res.data.res)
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
  nodes: dependant.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ),
};
const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? datas.nodes.map((c) => c.dependant_id) : []);
};

const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.dependant_id]: prevChecked.filter((item) => item !== c.dependant_id));
};

    return (
      <>
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LISTS OF DEPENDANTS</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              This page display list of Dependants
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by dependant name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
            <DocsExample href={'dependant/add/' + arrData} add="dependant LIST">
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === datas.nodes.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
       <CTableHeaderCell>HOSPITALCODE</CTableHeaderCell>
	   <CTableHeaderCell>PRINCIPAL_NAME</CTableHeaderCell>
       <CTableHeaderCell>DEPENDANT_NAME</CTableHeaderCell>
	   <CTableHeaderCell>RELATIONSHIP</CTableHeaderCell>
	   <CTableHeaderCell>MOBILE</CTableHeaderCell>
	   <CTableHeaderCell>GENDER</CTableHeaderCell>
	   <CTableHeaderCell>ADDRESS</CTableHeaderCell>
      
	   
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (datas.nodes.length ===0?'':datas.nodes.map((item)=>(
            <CTableRow key={item.dependant_id}>
               <CTableDataCell><input type="checkbox" id={item.dependant_id}
                checked={checked.includes(item.dependant_id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.dependant_id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.hospital_id}</CTableDataCell>
			<CTableDataCell>{item.patient.fullname}</CTableDataCell>
       <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{item.relationship}</CTableDataCell>
	   <CTableDataCell>{item.phone}</CTableDataCell>
       <CTableDataCell>{item.gender}</CTableDataCell>
	   <CTableDataCell>{item.address}</CTableDataCell>
      
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" /> <p>Total Count: {data.totalItems}</p>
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

export default DependantView