import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
//import { AuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import {AuthContext} from "../../context/authContext";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import { Pagination, Stack, Table } from '@mui/material';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import DataTable from 'datatables.net-dt';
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

const ListAccount = () =>{
       const [account, setAccount] = useState([]);
        const [page, setPage] = React.useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
  
   
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_ACCOUNT") > -1) ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("ADD_ACCOUNT") > -1){
      setcanAdd(true) 
    }
    }
    load()

const loadItem = async e =>{
 try{
     await app.get(`/account/${startIndex}/${per_page}`)
     .then(res =>{
        setAccount(res.data.res)
		        setData(res.data)
      setLoading(false)
     })
     .catch(err=>{
        showToastMessage('Error occured while trying to load data! :' + err, 'error')
     })  
    }catch(err){
         showToastMessage('Error occured, reason: ' +err, 'error')
        }
        
    }
  loadItem();
         //===============================

  }, [currentUser, permissions, navigate])
 const handleChange = async (e, value) => {
    setPage(value);
    try{
     await app.get(`/account/${page}/${per_page}`)
     .then(res =>{
        setAccount(res.data.res)
        setData(res.data)
     })
     .catch(err=>{
        showToastMessage('Error occured while trying to load data !'+err, 'error')
     }) 
    }catch(err){
        showToastMessage('Error occured, reason: ' +err, 'error')
        }

 }

const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: account.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ),
};
    return (
           <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LIST OF ACCOUNT</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
              Using the Add New button to create new Account.
            </p>
          <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>

            <DocsExample href="account/add" add="Account List" showAdd={canAdd}></DocsExample>

       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       <CTableHead>
       <CTableRow >
       <CTableHeaderCell>NAME</CTableHeaderCell>
        <CTableHeaderCell>ACCTYPE</CTableHeaderCell>
       <CTableHeaderCell>EDITEDBY</CTableHeaderCell>
       <CTableHeaderCell>CREATED_DATE</CTableHeaderCell>
       <CTableHeaderCell>LAST_UPDATED</CTableHeaderCell>
      
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         datas.nodes.length===0? '': datas.nodes.map((item)=>(
            <CTableRow key={item.id}>
       <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{item.account_type.name}</CTableDataCell>
        <CTableDataCell>{item.user.surname + ' ' + item.user.othername}</CTableDataCell>
        <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
        <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell>
      
       </CTableRow>
            ))
           
        }
      </CTableBody>
       </CTable>
    <p>
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" />
    </Stack>
       </p>


      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default ListAccount;