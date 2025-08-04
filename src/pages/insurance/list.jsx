import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { per_page, startIndex } from '../../helpers/paging_indexes';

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
import moment from 'moment';
const ListInsurance= () =>{
       const [insurance, setInsurance] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
 
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
  

useEffect(()=>{
const loadItem = async e =>{
 try{ 
       await app.get(`/insurance/${startIndex}/${per_page}`)
       .then(res=>{
        setInsurance(res.data.res)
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
if(!(permissions.indexOf("ADD_HOSPITAL") > -1) || !currentUser){
  navigate('/')
}

  }, [permissions, currentUser, navigate])
  //=====================================
  const handleChange = async (e, value) => {
    setPage(value);
        await app.get(`/insurance/${page}/${per_page}`)
       .then(res=>{
        setInsurance(res.data.res)
        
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
  nodes: insurance.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ),
};
    return (
       <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>List of Insurance</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              Using the Add New button to create new Insurance.
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by NAME' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
            <DocsExample href="insurance/add" add="LIST" showAdd={permissions.indexOf("ADD_INSURANCE") > -1? true: false}>
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       
       <CTableHeaderCell>NAME</CTableHeaderCell>
       <CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
        <CTableHeaderCell>DATE CREATED</CTableHeaderCell>
        <CTableHeaderCell></CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (datas.nodes.length ===0?'':datas.nodes.map((item)=>(
            <CTableRow key={item.name}>
            <CTableDataCell>{item.name}</CTableDataCell>
            <CTableDataCell>{item.description}</CTableDataCell>
            <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
       <CTableDataCell>
       <CButtonGroup>
      {permissions.indexOf("EDIT_INSURANCE") > -1?  <CButton color="secondary" size="sm" ><Link to={`/insurance/add`}  state={item.id} className="edit" style={{color:'white', textDecoration:'none'}}> Edit</Link></CButton> :''}
        { permissions.indexOf("DELETE_INSURANCE") > -1?  <CButton color="danger" size="sm" ><Link to={'/delete'}  state={item.id +'&/insurance&/insurance/delete/'} className="delete" style={{color:'white', textDecoration:'none'}}>Delete</Link></CButton>:''}
        </CButtonGroup> </CTableDataCell>
       </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" />
    </Stack>
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
    
        
        
       
       
    )
}

export default ListInsurance