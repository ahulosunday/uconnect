import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
//import { AuthContext } from "../../context/authContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {AuthContext} from "../../context/authContext";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import { Pagination, Stack, Table } from '@mui/material';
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
import BF from './balancebefere';
import DefaultLogo from '../../img/logo2.png'
import ReportByPermittedDetails from './reportbypermitteddetails';

const ReportByPermitted = (props) =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [oneUser, setOneUser] = useState([])
	//	const state = useLocation().state
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [count, setCount] = useState(0)
   const [info, setInfo] = React.useState([])
   const [bf, setBf] = useState(0)
   var bal = 0;
  
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_STATEMENT") > -1)){
        navigate('/')
    }
    const load = e =>{
    if(permissions.indexOf("VIEW_STATEMENT") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/payment/summary/user/${props.permittedby}/${props.sdate}/${props.edate}/1/2/3/4/5`)
		.then(res =>{
		   setData(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
	getUser();

  }, [currentUser, permissions, navigate, count])

    return (

            <DocsExample href="refund/add" add="Permitted Transaction within the selected period" showAdd={canAdd}>
           
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
	 
       <CTableHead>
       <CTableRow >
	  
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	  
         
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} /> 
       {
        
         data.length===0? '': data.map((item, index)=>{
          
          bal = bal +  parseFloat(item.amount )
		 return (
            <CTableRow key={index}>
	   <CTableDataCell><Link to={'/report-by-user/permitted/'} state={props.permittedby + '&' + props.sdate + '&' + props.edate} >{item.name}</Link></CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
       
       </CTableRow>
            )
		 })
        }
        <CTableRow>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell><b>{formatCurreny.format(bal)}</b></CTableDataCell>
     </CTableRow> 
      </CTableBody>
       </CTable>
	  
	   </DocsExample>
      
        
        
       
       
    )
}

export default ReportByPermitted;