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
const ListPlan = () =>{
       const [hmo, setHmo] = useState([]);
       const [page, setPage] = React.useState(1);
       const [data, setData] = useState([]);
 
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
  

useEffect(()=>{
const loadItem = async e =>{
 try{ 
       await app.get(`/hmoplan/${page}/${per_page}`)
       .then(res=>{
        setHmo(res.data.res)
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
if(!(permissions.indexOf("VIEW_HMOS") > -1) || !currentUser){
  navigate('/')
}
  }, [permissions, currentUser, navigate, page])
  //=====================================
  const handleChange = async (e, value) => {
         setPage(value);
    };
     const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: hmo.filter((item) =>
    item.plan.toLowerCase().includes(search.toLowerCase())
  ),
};
    return (
       <CRow >
<CCol xs={12} style={{fontSize:'11px'}}>
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'aliceblue'}}>
            <strong style={{color:'black'}}>LISTS OF HMOs Plan</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              Using the Add New button to create new HMO Plan.
            </p>
             <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by HMO Plan' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
            <DocsExample href="hmoplan/add" add="HMO Plans" showAdd={permissions.indexOf("ADD_HMOS") > -1? true: false}>
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell>INSURANCE</CTableHeaderCell>
       <CTableHeaderCell>TYPE</CTableHeaderCell>
       <CTableHeaderCell>SUBTYPE</CTableHeaderCell>
       <CTableHeaderCell>ORGANISATION</CTableHeaderCell>
       <CTableHeaderCell>HMO_NAME</CTableHeaderCell>
       <CTableHeaderCell>PLAN</CTableHeaderCell>
       <CTableHeaderCell>EDITEDBY</CTableHeaderCell>
         <CTableHeaderCell></CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (datas.nodes.length ===0?'':datas.nodes.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell>{item.insurance.name}</CTableDataCell>
               <CTableDataCell>{item.gifship.name}</CTableDataCell>
               <CTableDataCell>{item.gifshiptype.name}</CTableDataCell>
               <CTableDataCell>{item.gifshipPackage.name}</CTableDataCell>
            <CTableDataCell>{item.hmo.name}</CTableDataCell>
       <CTableDataCell>{item.plan}</CTableDataCell>
       <CTableDataCell>{item.user.email}</CTableDataCell>
       
       <CTableDataCell>
       <CButtonGroup>
      {permissions.indexOf("EDIT_HMOS") > -1?  <CButton color="secondary" size="sm" ><Link to={`/hmoplan/add`}  state={item.id} className="edit" style={{color:'white', textDecoration:'none'}}> Edit</Link></CButton> :''}
        { permissions.indexOf("DELETE_HMOS") > -1?  <CButton color="danger" size="sm" ><Link to={'/delete'}  state={item.id +'&/hmoplan/&/hmoplan/update/'} className="delete" style={{color:'white', textDecoration:'none'}}>Delete</Link></CButton>:''}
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

export default ListPlan