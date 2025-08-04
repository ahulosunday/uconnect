import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Pagination, Stack } from '@mui/material';
import { trackPromise } from 'react-promise-tracker';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import showToastMessage from '../../components/toast';

import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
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


const route_of_administrationList = () =>{
  let [loading, setLoading] = useState(true);
  const [data, setData] = useState([])
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
        const state  = useLocation().state

useEffect(()=>{
    
        const loadItem = async e =>{
            try{
               setLoading(true)
                  await app.get(`/route_of_administration`).then(res=>{
                   setData(res.data)
                     setLoading(false)
                   }).catch(err=>{
                       setLoading(false)
                     showToastMessage('Error occured while loading data ...:'+ err, 'error')
                   })
                    }catch(err){
                       setLoading(false)
                    showToastMessage('Error occured while loading data ...', 'error')
                   }
                   
               }
              
    loadItem()
    
 
         //===============================
         if(!(permissions.indexOf("VIEW_USER") > -1) ){
          navigate('/')
         }

  }, [permissions, navigate, currentUser])


    return (
   
   
        <CRow >
        <CCol xs={12} xl={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'aliceblue'}}>
            <strong style={{color:'black'}}>Route of Administration</strong>
          </CCardHeader>
          <CCardBody>
         
            <DocsExample href="route/admin/add" add="Routes" showAdd={permissions.indexOf("ADD_USER") > -1? true:false}>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow>
       <CTableHeaderCell>Name</CTableHeaderCell>
        <CTableHeaderCell>Dosage Form</CTableHeaderCell>
         <CTableHeaderCell>AttendedBy</CTableHeaderCell>
       <CTableHeaderCell></CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
  <Loadings loading = { loading} />
       {
        
            data.length===0? '' : data.map((item)=>(
            <CTableRow>
       <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{item.dosage_form.name}</CTableDataCell>
       <CTableDataCell>{item.user.email}</CTableDataCell>
       <CTableDataCell>
        <CButtonGroup>
               { permissions.indexOf("EDIT_USER") > -1? <CButton color="secondary" size="sm" ><Link to={`/route/admin/add`}  state={item.id} className="edit" style={{color:'white', textDecoration:'none'}}> Edit</Link></CButton> : '' }
               { permissions.indexOf("DELETE_USER") > -1? <CButton color="danger" size="sm" > <Link to={'/delete'}  state={item.id +'&/route/admin/&/route_of_administration/'} className="delete" style={{color:'white', textDecoration:'none'}}>Delete</Link></CButton> :''}
                </CButtonGroup>
       </CTableDataCell>
       </CTableRow>
            ))
           
        }
      </CTableBody>
       </CTable>    
       </DocsExample>
       </CCardBody>
       <CCardFooter></CCardFooter>
       </CCard>
       </CCol>
       </CRow>
       )
}

export default route_of_administrationList