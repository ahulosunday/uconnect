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
import moment from 'moment'
const Refunded = (props) =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
		const state = props.state
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [checked, setChecked] = useState([])
   const [ inputs, setInputs ] = useState([])
   const [bank, setBank] = useState([])
   const [count, setCount] = useState(0)
useEffect(()=>{
    if(!(permissions.indexOf("MAKE_REFUND") > -1) || state === null ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("MAKE_REFUND") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/patient/${state}`)
		.then(res =>{
		   setUser(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
const loadItem = async e =>{
 try{
     await app.get(`/refund/refund/${state}/1/2`)
     .then(res =>{
        setData(res.data)
      setLoading(false)
     })
     .catch(err=>{
		setLoading(false)
        showToastMessage('Error occured while trying to load data! :' + err, 'error')
     })  
    }catch(err){
         showToastMessage('Error occured, reason: ' +err, 'error')
        }
        
    }
	getUser()
  loadItem();
  
         //===============================

  }, [currentUser, permissions, navigate, state, count])


const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: data.filter((item) =>
    item.narration.toLowerCase().includes(search.toLowerCase())
  ),
};


    return (
           <CRow >
          
<CCol xs={12} >
        <CCard className="mb-12" >
          <CCardBody>

            <DocsExample href="refund/add" add="Refunded Transaction" showAdd={canAdd}></DocsExample>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       <CTableHead>
       <CTableRow >
	  
        <CTableHeaderCell>DATE_ISSUED</CTableHeaderCell>
		<CTableHeaderCell>REF NO</CTableHeaderCell>
       <CTableHeaderCell>NARRATION</CTableHeaderCell>
	   <CTableHeaderCell>QTY</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	   <CTableHeaderCell>ADDEDBY</CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         datas.nodes.length===0? '': datas.nodes.map((item, index)=>{

		 return (
            <CTableRow key={index}>
      
       <CTableDataCell>
		<Link to={'/print-receipt/refund/'} state={state + '&' + item.batchno + '&' + 'Reprint'}>{moment(item.createdAt).format('MMMM Do YYYY')}</Link>
		</CTableDataCell>
	   <CTableDataCell>{item.batchno}</CTableDataCell>
	   <CTableDataCell>{item.narration}</CTableDataCell>
	   <CTableDataCell>{item.qty}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
		<CTableDataCell>{item.user.email}</CTableDataCell>
       </CTableRow>
            )
		 })
           
        }
      </CTableBody>
       </CTable>
      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default Refunded;