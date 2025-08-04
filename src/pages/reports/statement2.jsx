import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useRef, useState } from "react";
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
import moment from 'moment';
import { DownloadTableExcel } from 'react-export-table-to-excel';
const Statement_await = () =>{
  const tableRef = useRef(null);
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [ewallet, setEwallet] = useState([])
		const state = useLocation().state
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [count, setCount] = useState(0)
   const [info, setInfo] = React.useState([])
   const [bf, setBf] = useState(0)
   var bal = 0;
   var bal2 = 0;
   var bal3 = 0;
   var bal4 = 0;
   const [ inputs, setInputs ] = useState({
	patient_id: state, sdate: formatDate(new Date()), edate: formatDate(new Date())
   })
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_STATEMENT") > -1) || state === null ){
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
		await app.get(`/patient/${state}`)
		.then(res =>{
		   setUser(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
	getUser();

  }, [currentUser, permissions, navigate, state, count])

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
  const handleView = async()=>{
	await app.get(`/awit/${state}/${inputs.sdate}/${inputs.edate}`).then(res=>{
		  setData(res.data)
		}).catch(err=>{
	  
		})
    await app.get(`/awit/${state}/${inputs.sdate}`).then(res=>{
		  res.data.map((item)=>{
        bal2 = bal2 + (parseFloat(item.amount) - parseFloat(item.price) ) 
   })
   setBf(bal2)
   
		}).catch(err=>{
	  
		})
	
	   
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
            <strong style={{color:'white'}}>STATEMENT FOR {user.hospital_id + ' ' + user.firstname + ' ' + user.lastname}</strong>
          </CCardHeader>
          <CCardBody>

            <DocsExample href="refund/add" add="Transaction History" showAdd={canAdd}></DocsExample>
            <CTable>
            <CTableRow>
          <CTableDataCell><CFormInput type='date' value={inputs.sdate} name='sdate' onChange={handleChange} /></CTableDataCell>
          <CTableDataCell><CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell><CButton onClick={handleView}>View</CButton></CTableDataCell>
        </CTableRow>
            </CTable>
          
            <>
            <div id='printableDiv'>
             <p style={{textAlign:'center'}}><b>
          <img src={DefaultLogo} height={50} /><br/>
         {info.name}<br/>
         {info.address}<br/> 
         {info.email} / {info.phone}
          </b>
          </p>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive ref={tableRef}>
	 
       <CTableHead>
		 <CTableRow>
      <CTableDataCell >Name:<b> {user.firstname + ' '+ user.lastname}</b></CTableDataCell>
      <CTableDataCell>H/N:<b> {user.hospital_id}</b></CTableDataCell>
      <CTableDataCell>Phone:<b> {user.phone}</b></CTableDataCell>
      <CTableDataCell colSpan={2}>Address:<b> {user.address}</b></CTableDataCell>
      <CTableDataCell colSpan={2}>Date:<b> {formatDate(new Date())}</b></CTableDataCell>
     </CTableRow>
     <CTableRow >
       <CTableDataCell colSpan={2} >Start Date:<b> {moment(inputs.sdate).format('YYYY-MM-DD')}</b></CTableDataCell>
      <CTableDataCell colSpan={2}>End Date:<b> {moment(inputs.edate).format('YYYY-MM-DD')}</b></CTableDataCell> 

	  </CTableRow>
       <CTableRow >
	  
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
    <CTableHeaderCell>QTY</CTableHeaderCell>
    <CTableHeaderCell>AMOUNT BILLED</CTableHeaderCell>
     
	   <CTableHeaderCell>AMOUNT PAID</CTableHeaderCell>
	   <CTableHeaderCell>BALANCE</CTableHeaderCell>
         
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         data.length===0? '': data.map((item, index)=>{
          
          bal = bal + (parseFloat(item.amount) - parseFloat(item.price) ) ;
          bal3 = bal3 + parseFloat(item.price);
          bal4 = bal4 + parseFloat(item.amount);

		 return (
            <CTableRow key={index}>
       <CTableDataCell>{item.datepay === '0' ? moment(item.datecreated).format('MMM Do YYYY, h:mm:ss a'): moment(item.datepay).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>
       <CTableDataCell>{item.name}</CTableDataCell>
       <CTableDataCell>{item.quantity === 0? '': item.quantity}</CTableDataCell>
     <CTableDataCell>{item.price < 1? '' : formatCurreny.format(item.price)}</CTableDataCell>
    <CTableDataCell>{item.amount === 0? '':formatCurreny.format(item.amount)}</CTableDataCell>
		
        <CTableDataCell>{formatCurreny.format(bal)}</CTableDataCell>
       
       </CTableRow>
            )
		 })
        }
       {/* <CTableRow>
		<CTableDataCell>G/Total</CTableDataCell>
		<CTableDataCell></CTableDataCell>
    <CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell>{formatCurreny.format(bal3)}</CTableDataCell>
		<CTableDataCell>{formatCurreny.format(bal4)}</CTableDataCell>
		<CTableDataCell><b>{formatCurreny.format(bf +  bal)}</b></CTableDataCell>
     </CTableRow> 
     */}
     <CTableRow style={{fontSize:17}}>
     <CTableDataCell>Sub-Total</CTableDataCell>
    
		<CTableDataCell colSpan={2}>Amount Billed:<br /><b> {formatCurreny.format(bal3)}</b></CTableDataCell>
		<CTableDataCell colSpan={2}>Amount Paid:<br /><b>  {formatCurreny.format(bal4)}</b></CTableDataCell>
		<CTableDataCell colSpan={2}>Amount Due: <br /><b> {formatCurreny.format(bal)}</b></CTableDataCell>
     </CTableRow> 
     <CTableRow style={{fontSize:17}}>
      <CTableDataCell><b>Total Amount B/F</b></CTableDataCell>
		<CTableDataCell></CTableDataCell>
   		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
    <CTableDataCell></CTableDataCell>
		
		<CTableDataCell colSpan={2}><b>{formatCurreny.format(bf)}</b></CTableDataCell>
     </CTableRow> 
     <CTableRow style={{fontSize:17}}>
      <CTableDataCell><b>BALANCE</b></CTableDataCell>
		<CTableDataCell></CTableDataCell>
   		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
    <CTableDataCell></CTableDataCell>
	
		<CTableDataCell colSpan={2}><b>{formatCurreny.format(bf + bal )}</b></CTableDataCell>
     </CTableRow> 
      </CTableBody>
       </CTable>
      
</div>
<DownloadTableExcel
                    filename="export"
                    sheet="reports"
                    currentTableRef={tableRef.current}
                >

                   <button> Export excel </button>

                </DownloadTableExcel> | <Link onClick={print}>Print</Link>
 </>

      
      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default Statement_await;