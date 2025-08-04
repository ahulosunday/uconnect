import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
//import { AuthContext } from "../../context/authContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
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
import formatDate from '../../components/formatDate';

const BF = (props) =>{
 
       const [user, setUser] = useState([])
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
		const state = props.state
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   var bal = 0;
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_REPORTS") > -1) || state === null ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("ADD_REPORTS") > -1){
      setcanAdd(false) 
    }
    }
    load()
  const handleView = async()=>{
	
		await app.get(`/payment/summary/patient/${state}/${props.sdate}/bf/1`).then(res=>{
		  setData(res.data)
		}).catch(err=>{
	  
		})
	   
  }
  handleView()
  }, [currentUser, permissions, navigate, state, props.sdate ])




    return (
		<>
       {
         data.length===0? '': data.map((item, index)=>{
          bal = bal + ( item.amount_paid - item.amount)
		 })
        }
		<CTableRow>
		<CTableDataCell>B/F</CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell>{formatCurreny.format(bal)}</CTableDataCell>
     </CTableRow> 

    </>
        
        
       
       
    )
}

export default BF;