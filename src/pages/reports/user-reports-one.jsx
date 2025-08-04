import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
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
import { DocsCallout, DocsExample } from '../../components'
import Loadings from '../../components/loading';
import { formatCurreny } from '../../components/formatCurrency';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import DefaultLogo from '../../img/logo2.png'
import moment from 'moment';
import formatDate from '../../components/formatDate';
import Print from '@mui/icons-material/Print';
const ReportByOne = () =>{
 
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [info, setInfo] = useState([])
	    const [ inputs, setInputs ] = useState({
            sdate: formatDate(new Date()), edate: formatDate(new Date())
        })
        var bal = 0;
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
 
 
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_REPORTS") > -1) ){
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
  }, [currentUser, permissions, navigate])

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
  const handleView = async()=>{
    try{
	setLoading(true)
	await app.get(`/payment/summary/user/date/${currentUser?.id}/${inputs.sdate}/${inputs.edate}/0/1/2/prev`).then(res=>{
		  setData(res.data)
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
          <>
           <DocsCallout
        name="Patient Detail"
        href='/patient/'
        content={currentUser?.surname + ' ' + currentUser?.othername + ' ' + currentUser?.email}
      />


<CCardBody> <DocsExample href="refund/add" add="Pevious Receipt" >
            <CTable>
            <CTableRow>
          <CTableDataCell>Start Date:<CFormInput type='date' name='sdate' value={inputs.sdate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell>End Date:<CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell><br /><CButton onClick={handleView}>View</CButton></CTableDataCell>
        </CTableRow>
            </CTable>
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
       
	  	   <CTableDataCell><
            Link to={`/view-details/req/1`} state={item.tablename + '&' + item.batch_no} style={{textDecoration:'none'}}>{moment(item.createdAt).format('MMMM Do YYYY')}</Link>
            </CTableDataCell>
	   <CTableDataCell>{item.batch_no}</CTableDataCell>
	   <CTableDataCell>{item.narration}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
		<CTableDataCell>{item.user}</CTableDataCell>
       
       </CTableRow>
            )
		 })
        }
        <CTableRow>
       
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
      </DocsExample>
      </CCardBody>
    
<Link onClick={print}>Print</Link>
          </>
       
       
    )
}

export default ReportByOne;