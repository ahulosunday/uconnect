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
import moment from 'moment';
const ViewStatementByUserMode = () =>{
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
   var bal2 = 0;
   const [ inputs, setInputs ] = useState({
	user: '', sdate: formatDate(new Date()),edate: formatDate(new Date()), pmode:'null'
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

const selectUser = async e =>{
  try{
const id  = e.target.value
await app.get(`/user/get/0/${id}/1/0/0/0/0`).then(res=>{
  setOneUser(res.data)
}).catch(err=>{
  
})
  }
  catch(err){

  }
}
  const handleView = async()=>{
	await app.get(`/payment/summary/user/${inputs.user}/${inputs.pmode}/${inputs.sdate}/${inputs.edate}/1/2/3/4`).then(res=>{
		  setData(res.data)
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
            <strong style={{color:'white'}}>STATEMENT FOR SELECTED PERIOD</strong>
          </CCardHeader>
          <CCardBody>

            <DocsExample href="refund/add" add="Transaction History" showAdd={canAdd}></DocsExample>
            <CTable>
            <CTableRow xs={12}>
				<CTableDataCell>Cashier
					<CFormSelect name='user' onChange={e =>{
            handleChange(e)
             selectUser(e)
            }
              }>
				
					<option value={0}>--select--</option>
					{
	
					user.length === 0? '':	user.map((items, index)=>(
							<option key={items.id} value={items.id}>{items.username}</option>
							)
						)
					}
					</CFormSelect></CTableDataCell>
					<CTableDataCell>
						Mode of Payment
						<CFormSelect name='pmode'onChange={  handleChange}>
						<option value={'null'}>--select--</option>
							<option value={'POS'}>POS</option>
							<option value={'Transfer'}>Transfer</option>
							<option value={'Cash'}>Cash</option>
						</CFormSelect>
					</CTableDataCell>
          <CTableDataCell>Start Date:<CFormInput value={inputs.sdate} type='date' name='sdate' onChange={handleChange} /></CTableDataCell>
          <CTableDataCell>End Date:<CFormInput type='date' value={inputs.edate} name='edate' onChange={handleChange} /></CTableDataCell>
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
      <CTableDataCell colSpan={2} >Cashier Name:<b> {oneUser.surname + ' '+ oneUser.othername}</b></CTableDataCell>
	  <CTableDataCell colSpan={2}>Modr of Payment:<b> {inputs.pmode}</b></CTableDataCell>
      <CTableDataCell >Start Date:<b> {inputs.sdate}</b></CTableDataCell>
      <CTableDataCell >End Date:<b>{ inputs.edate}</b></CTableDataCell>
      
     </CTableRow>
       <CTableRow >
	  
        <CTableHeaderCell>DATE</CTableHeaderCell>
    <CTableHeaderCell>RECEIPT NO</CTableHeaderCell>
		<CTableHeaderCell>DESCRIPTION</CTableHeaderCell>
       <CTableHeaderCell>DEBIT</CTableHeaderCell>
	   <CTableHeaderCell>CREDIT</CTableHeaderCell>
	   <CTableHeaderCell>BALANCE</CTableHeaderCell>
         
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} /> 
       {
        
         data.length===0? '': data.map((item, index)=>{
          
          bal = bal + ( item.amount - item.amount_paid)
		 return (
            <CTableRow key={index}>
       <CTableDataCell>{moment(item.createdAt).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>
	   <CTableDataCell><Link to={`/view-details/req/1`} state={item.tablename + '&' + item.batch_no} style={{textDecoration:'none'}}>{item.batch_no}</Link></CTableDataCell>
	   <CTableDataCell>{item.narration}</CTableDataCell>
        <CTableDataCell>{item.amount ===0? '':formatCurreny.format(item.amount)}</CTableDataCell>
		<CTableDataCell>{item.amount_paid  === 0? '': formatCurreny.format(item.amount_paid)}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(bal)}</CTableDataCell>
       
       </CTableRow>
            )
		 })
        }
        <CTableRow>
		<CTableDataCell>G/Total</CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell><b>{formatCurreny.format(bf +  bal)}</b></CTableDataCell>
     </CTableRow> 
      </CTableBody>
       </CTable>
      
</div>
 <Link onClick={print}>Print</Link>
 </>

      }  
      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default ViewStatementByUserMode;