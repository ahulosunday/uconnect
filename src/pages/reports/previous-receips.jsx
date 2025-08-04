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
import BF from './balancebefere';
import DefaultLogo from '../../img/logo2.png'
import Print from '@mui/icons-material/Print';
import moment from 'moment';

const ViewStatementByDateDetails = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
     
	//	const state = useLocation().state
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [count, setCount] = useState(0)
   const [info, setInfo] = React.useState([])
   const [bf, setBf] = useState(0)
   var bal = 0;
   var bal2 = 0;
   const [ inputs, setInputs ] = useState({ sdate: formatDate(new Date()), edate: formatDate(new Date())
   })
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_STATEMENT") > -1)){
        navigate('/')
    }
    const info = async()=>{
      try{
    await app.get('/info').then(res=>{
      setInfo(res.data)
    }).catch(err=>{
    
    })
    
      }
      catch(err){
    
      }
     }
     info()
    const load = e =>{
    if(permissions.indexOf("VIEW_STATEMENT") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/users`)
		.then(res =>{
		   setUser(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
	getUser();

  }, [currentUser, permissions, navigate, count])

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
  const handleView = async()=>{
    try{
	setLoading(true)
	await app.get(`/payment/summary/user/date/${inputs.sdate}/${inputs.edate}/0/1/2/prev/0`).then(res=>{
		  setData(res.data)
      console.log(res.data)
      	setLoading(false)
		}).catch(err=>{
	  	setLoading(false)
		})	
  }
  catch(error){
	setLoading(false)
  }
	   
  }
  const print =()=>{
    try {const printContents = document.getElementById('printableDiv').innerHTML
     const originalContents = document.body.innerHTML;
     document.body.innerHTML = printContents;
     window.print();
     document.body.innerHTML = originalContents}
     catch(err){
       return null
     }
   }

    return (
           <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>PREVIOUS RECEIPTS</strong>
          </CCardHeader>
          <CCardBody>

            <DocsExample href="refund/add" add="Previous Receipts" showAdd={canAdd}></DocsExample>
            <CTable>
            <CTableRow>
          <CTableDataCell>Start Date:<CFormInput type='date' name='sdate' value={inputs.sdate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell>End Date:<CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell><br /><CButton onClick={handleView}>GO</CButton></CTableDataCell>
        </CTableRow>
            </CTable>
            <Loadings loading = { loading} />
           { data.length===0? 'No record found!':
            <>
            <div id='printableDiv'>
             <p style={{textAlign:'center'}}><b>
          <img src={DefaultLogo} height={50} /><br/>
         {info.name}<br/>
         {info.address}<br/> 
         {info.phone}
          </b>
          </p>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
	 
       <CTableHead>
		 <CTableRow>
      <CTableDataCell colSpan={2}>Start Date:<b> {inputs.sdate}</b></CTableDataCell>
      <CTableDataCell colSpan={2}>End Date:<b>{ inputs.edate}</b></CTableDataCell>
      <CTableDataCell colSpan={2}></CTableDataCell>
     </CTableRow>
       <CTableRow >
	   <CTableHeaderCell></CTableHeaderCell>
        <CTableHeaderCell>DATE</CTableHeaderCell>
    <CTableHeaderCell>RECEIPT NO</CTableHeaderCell>
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
        <CTableHeaderCell>AMOUNT</CTableHeaderCell>
		<CTableHeaderCell>CREATED_BY</CTableHeaderCell>
         
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       

       {
        
         data.length===0? '': data.map((item, index)=>{
          
          bal = bal + item.amount 
		 return (
            <CTableRow key={index}>
        <CTableDataCell><Link to={`/Show2Print`} state={item.tablename + '&' + item.batch_no + '&' + item.service_name} style={{textDecoration:'none'}}><Print /></Link></CTableDataCell>
	  	   <CTableDataCell><Link to={`/view-details/req/1`} state={item.tablename + '&' + item.batch_no} style={{textDecoration:'none'}}>{moment(item.createdAt).format('MMM Do YYYY, h:mm:ss a')}</Link></CTableDataCell>
	   <CTableDataCell>{item.batch_no}</CTableDataCell>
	   <CTableDataCell>{item.narration}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
		<CTableDataCell>{item.user}</CTableDataCell>
       
       </CTableRow>
            )
		 })
        }
        <CTableRow>
        <CTableDataCell></CTableDataCell>
		<CTableDataCell>G/Total</CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell><b>{formatCurreny.format(bal)}</b></CTableDataCell>
		<CTableDataCell></CTableDataCell>
     </CTableRow> 
      </CTableBody>
       </CTable>
      
</div>
 
 </>

      }  
      </CCardBody>
    
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default ViewStatementByDateDetails;