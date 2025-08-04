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
import CustomizedMenus from '../payment/inner-menu';
import moment from 'moment';
const ViewHistory = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [ewallet, setEwallet] = useState(0)
		const state = useLocation().state
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [checked, setChecked] = useState([])
   const [ inputs, setInputs ] = useState([])
   const [bank, setBank] = useState([])
   const [count, setCount] = useState(0)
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
     await app.get(`/payment/batch/sum/${state}`)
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
    const getAmount = async() =>{
      try{
          await app.get(`/ewallet/customer/1/${state}/`).then(res=>{
setEwallet(res.data[0].amount)
          }).catch(err=>{
            
          })
      }
      catch(err){

      }
    }
	getUser();
  loadItem();
  getAmount();
  const loadBank = async()=>{
    await app.get(`/bank/bank`)
      .then(res =>{
       setBank(res.data);
      })
      .catch(err=>{
      })
  }
  
  loadBank();
         //===============================

  }, [currentUser, permissions, navigate, state, count])


const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: data.filter((item) =>
    item.batch_no.toLowerCase().includes(search.toLowerCase())
  ),
};

    return (
           <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>LIST OF TRANSACTION FOR {user.hospital_id + ' ' + user.firstname + ' ' + user.lastname}</strong>
          </CCardHeader>
          <CCardBody>
       
          <CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>

            <DocsExample href="refund/add" add="Transaction History" showAdd={canAdd}></DocsExample>
            <div style={{textAlign: 'right'}}>   <CustomizedMenus state={state} />   </div>
            <Link className ="btn btn-info" to={'/statemet/await/2'} state={state} style={{textDecoration:'none', color: 'white'}}>Statement Details</Link> |
            {/* <Link className ="btn btn-info" to={'/statemet/1'} state={state} style={{textDecoration:'none', color: 'white'}}>Statement </Link> |*/} <Link className ="btn btn-info" to={'/statemet/details/2'} state={state} style={{textDecoration:'none', color: 'white'}}>Statement without Details</Link>
           
           
            <p style={{textAlign:'right'}}>Available Deposit:<b style={{color:'green'}}>
              <Link to={'/ewallet/1'} state={state} style={{textDecoration: 'none'}}>{formatCurreny.format(ewallet)}</Link></b> </p>
         <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       
       <CTableHead>
       <CTableRow >
	  
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>RECEIPT NO#</CTableHeaderCell>
       <CTableHeaderCell>NARRATION</CTableHeaderCell>
	   <CTableHeaderCell>MODE OF PAYMENT</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	   <CTableHeaderCell>ACC USED</CTableHeaderCell>
       <CTableHeaderCell>CREATED_BY</CTableHeaderCell>
	   <CTableHeaderCell></CTableHeaderCell>
	   <CTableHeaderCell></CTableHeaderCell>
     <CTableHeaderCell></CTableHeaderCell>
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         datas.nodes.length===0? '': datas.nodes.map((item, index)=>{

		 return (
            <CTableRow key={index}>
           <CTableDataCell>{moment(item.createdAt).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>
	   <CTableDataCell>{item.batch_no}</CTableDataCell>
        <CTableDataCell>{item.narration}</CTableDataCell>
		<CTableDataCell>{item.transid}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
        <CTableDataCell>{item.bank}</CTableDataCell>
		<CTableDataCell>{item.user.email}</CTableDataCell>
    <CTableDataCell><Link to={`/payment/transaction/history/details`} state ={state + '&' + item.batch_no + '&' + item.transid + '/Reprint'} >View Details</Link></CTableDataCell>
		<CTableDataCell><Link to={`/print-receipt/1`} state ={state + '&' + item.batch_no + '&' + item.transid + '/Reprint'} >Print</Link></CTableDataCell>
		<CTableDataCell><Link to={`/print-receipt/1/details`} state ={state + '&' + item.batch_no + '&' + item.transid + '/Reprint'} >Print Details</Link></CTableDataCell>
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

export default ViewHistory;