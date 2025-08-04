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
import LoadingButton from '@mui/lab/LoadingButton';
import CustomizedTreeViewDialogEVoucher1 from '../chart_of_account/getChart1';
import moment from 'moment'
const Cashbook = () =>{
  const [SsumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [bank, setBank] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(false)
         const [loadingPermit, setLoadingPermit] = useState(false)
         const [counter, setCounter ] = useState(0)
		const location = useLocation().state
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [info, setInfo] = React.useState([])
   const [check, setCheck] = useState(false)
   var tdebit = 0; var tcredit = 0;
     const [checked, setChecked] = useState([])
   const [ inputs, setInputs ] = useState({
	 sdate: formatDate(new Date()), edate: formatDate(new Date()), bank_id: 0
   })

     const handleView = async()=>{
    try{
      setLoading(true)
	await app.get(`/journal/get/all/${inputs.sdate}/${inputs.edate}/1/2/3/${inputs.bank_id}/xyz/1/2/3/4/`).then(res=>{
		  setData(res.data)
      setLoading(false)
		}).catch(err=>{
	  setLoading(false)
		})
    }
    catch(err){
setLoading(false)
    }
	   
  }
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
    const loadBank = async()=>{
        await app.get(`/bank/bank`)
        .then(res =>{
         setBank(res.data);
        })
        .catch(err=>{
        })
    }
    loadBank()
    load()
    handleView()

  }, [currentUser, permissions, navigate,counter])

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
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

  return(
    <CRow >
    <CCol xs={12} >
            <CCard className="mb-12" >
                  <CCardBody>
                    <DocsExample href="ref/" add="CASHBOOK REPORT" showAdd={canAdd}></DocsExample>
                 <CTable>
                <CTableRow>
                    <CTableDataCell>Account
                        <CFormSelect name='bank_id' id='bank_id' onChange={handleChange}>
                            <option value={0}>--select--</option>
                            {
                                bank.length === 0? '': bank.map((item)=>{
                                    return(
                                        <option value={item.chart_of_account_id}>{item.acc_number} - {item.acc_name}</option>
                                    )
                                })
                            }
                        </CFormSelect>
                    </CTableDataCell>
              <CTableDataCell>Start Date<CFormInput type='date' name='sdate' value={inputs.sdate}  onChange={handleChange} /></CTableDataCell>
              <CTableDataCell>End Date<CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
              <CTableDataCell><br /><CButton onClick={handleView}>View</CButton></CTableDataCell>
            </CTableRow>
                </CTable>
                <Link onClick={print}> <Print  /></Link>   
                    <div id='printableDiv'>
               <p>Cashbook report for the period: <b> {inputs.sdate}</b> to <b>{inputs.edate}</b> by <b>{inputs.bank_id}</b> </p>
               
<CTable className='table-responsive table-striped'>
<CTableHead>
<CTableRow>
<CTableHeaderCell>Trans_Date</CTableHeaderCell>
<CTableHeaderCell>Account_Code</CTableHeaderCell>
<CTableHeaderCell>Description</CTableHeaderCell>
<CTableHeaderCell style={{textAlign:'right'}}>Debit</CTableHeaderCell>
<CTableHeaderCell style={{textAlign:'right'}}>Credit</CTableHeaderCell>
</CTableRow>
</CTableHead>
<CTableBody>
    {
        data.length === 0? '': data.map((item)=>{
         if(item.t_type === 'DEBIT'){tdebit = tdebit + parseFloat(item.amt)}
         if(item.t_type === 'CREDIT'){tcredit = tcredit + parseFloat(item.amt)}
            return(
         <CTableRow>
        <CTableDataCell>{formatDate(new Date(item.d_entry))}</CTableDataCell>
        <CTableDataCell>{item.chart_of_account.accountCode}</CTableDataCell>
        <CTableDataCell>{item.chart_of_account.name}</CTableDataCell>
        <CTableDataCell style={{textAlign:'right'}}>{item.t_type === 'CREDIT'?'': formatCurreny.format(item.amt)}</CTableDataCell>
        <CTableDataCell style={{textAlign:'right'}}>{item.t_type === 'CREDIT'? formatCurreny.format(item.amt): ''}</CTableDataCell>
    </CTableRow>   
        )})
    }
    <CTableRow>
<CTableHeaderCell></CTableHeaderCell>
<CTableHeaderCell></CTableHeaderCell>
<CTableHeaderCell></CTableHeaderCell>
<CTableHeaderCell style={{textAlign:'right'}}>{formatCurreny.format(tdebit)}</CTableHeaderCell>
<CTableHeaderCell style={{textAlign:'right'}}>{formatCurreny.format(tcredit)}</CTableHeaderCell>
</CTableRow>
</CTableBody>
</CTable>
</div>
                </CCardBody>
                </CCard>
                </CCol>
                </CRow>
                
  )

}
export default Cashbook