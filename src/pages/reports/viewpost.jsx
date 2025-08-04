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
  CFormCheck,
  CFormInput,
  CFormSelect,
  CFormSwitch,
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
import moment from 'moment';


const ViewPost = () =>{
  const [SsumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(false)
         const [loadingPermit, setLoadingPermit] = useState(false)
         const [counter, setCounter ] = useState(0)
		const location = useLocation().state
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [ewallet, setEwallet] = React.useState('ewallets')
   const [check, setCheck] = useState(true)
   var bal = 0;
     const [checked, setChecked] = useState([])
   const [ inputs, setInputs ] = useState({
	 sdate: formatDate(new Date()) ,edate: formatDate(new Date()), ndate: formatDate(new Date())
   })

     const handleView = async()=>{
    try{
      var ele = document.getElementsByName('options');
      var options = ''
      for (var i = 0; i < ele.length; i++) {
        if (ele[i].type = "radio") {

            if (ele[i].checked)
                  options = ele[i].value
        }
    }
   setEwallet(options)

      setLoading(true)
	await app.get(`/get/All/Confirms/${inputs.sdate}/${inputs.edate}/${options}`).then(res=>{
		  setData(res.data)
      setLoading(false)
      setEwallet(options)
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
    load()
    handleView()

  }, [currentUser, permissions, navigate,counter])

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}


const handleSubmit = async ()=>{
    try{
     
 const listv = document.getElementById('permlist').value;
 const ewallets = document.getElementById('ewallet').value;
 const formFileSm = document.getElementById('ndate').value;

    if(listv === '' || listv.length === 0){
      showToastMessage('Please atleast one transaction to continue ...', 'error')
    }
        else{
          if(check ){
            const accountid = document.getElementById('account_id').value;
            if(accountid === ''){
              showToastMessage('Please select account or switch off the toggle to use default settings ...', 'error');
              return;
            }
            else{
              setLoadingPermit(true)
            
              await app.post(`/journal/postJournal/post/`,{ids:listv, id1: currentUser.id, chk: check, account: accountid, wk: ewallets, vdate: formFileSm })
          .then(res=>{
           setCounter(Math.floor(Math.random() * 10))
            setLoadingPermit(false)
            showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
            setCounter(Math.floor(Math.random() * 10))
          })
          .catch(err=>{
            setLoadingPermit(false)
           showToastMessage(err, 'error')
          }) 

            }
          }
          else{
      setLoadingPermit(true)
        await app.post(`/journal/postJournal/post/`,{ids:listv, id1: currentUser.id , chk: false, account: '', wk: ewallets, vdate: formFileSm})
    .then(res=>{
     setCounter(Math.floor(Math.random() * 10))
      setLoadingPermit(false)
      showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
     
    })
    .catch(err=>{
      setLoadingPermit(false)
     showToastMessage(err, 'error')
    })
  }
  }
    }
    catch(err){
      setLoadingPermit(false)
    }
  }
  const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? data.map((c) => c.id) : []);
};

const handleCheck = (e) => {
  setCheck(e.target.checked)
};

const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
};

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
          <CCardBody>

            <DocsExample href="ref/" add="Transaction History" showAdd={canAdd}></DocsExample>
       
           
           
            
           <div>Select Option to filter:&nbsp;&nbsp;
                <CFormCheck
                  button={{ color: 'danger', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="none"
                  value={'none'}
                  autoComplete="off"
                 defaultChecked
                  label="NONE"
                />&nbsp;
                <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="drugs"
                  value={'drugs'}
                  autoComplete="off"
                 
                  label="DRUGS"
                />&nbsp;
                 <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="imagings"
                  value={'imagings'}
                  autoComplete="off"
                  label="IMAGINGS"
                  
                />&nbsp;
                 <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="services"
                  value={'services'}
                  autoComplete="off"
                  label="SERVICES"
                  
                />&nbsp;
                 <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="tests"
                  value={'tests'}
                  autoComplete="off"
                  label="TESTS"
                  
                />&nbsp;
                 <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  value={'others'}
                  id="others"
                  autoComplete="off"
                  label="OTHERS"
                  
                />&nbsp;
                {/* <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="all"
                  value={'all'}
                  autoComplete="off"
                  label="ALL OF 1-5"
                  
                /> */}
                &nbsp;
                
                 <CFormCheck
                  button={{ color: 'success', variant: 'outline' }}
                  type="radio"
                  name="options"
                  id="ewailet"
                  value={'ewallet'}
                  autoComplete="off"
                  label="CASH DEPOSIT"
                  
                />&nbsp;
              </div>
              <br />
              <CTable>
            <CTableRow>
           
          <CTableDataCell> Start Date:<CFormInput type='date' name='sdate' value={inputs.sdate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell> End Date:<CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell><br /><CButton onClick={handleView}>View</CButton></CTableDataCell>
         
        </CTableRow>
       
       

            </CTable>
             <Loadings loading={loading} />
    {
      
            data.length === 0? 'No record found':
           
           
            <>
            <div id='printableDiv'>
            <h5 style={{color:'red'}}>Do you want to re-classify the selected transaction(s) ...?</h5>
          <CTable>
            <CTableRow>
            <CTableDataCell colSpan={3} className="text-medium-emphasis small">
         
              Note that this selection overide the default settings. Make sure that you select the appropriate account for the transaction.
            
          </CTableDataCell>
            </CTableRow>
            <CTableRow>
              <CTableDataCell style={{width: 200}}><br />
              <CFormSwitch
                label="Tick if yes, switch on"
                id="formSwitchCheckChecked"
                onClick={handleCheck} name='chbox'
                defaultChecked
              />
          </CTableDataCell>
          
              <CTableDataCell><br />
              Chart of Account
          <CFormInput type="hidden" name="account_id" id="account_id" value={location?.ids} />
                <CInputGroup className="mb-3">
                        <CustomizedTreeViewDialogEVoucher1 url={'/view2Post/1/2'}  />
                        <CFormInput type="text" value={location?.names} id="acc_number" readOnly   placeholder="account" />
                          </CInputGroup>
              </CTableDataCell>
              <CTableDataCell>
              Value Date: 
              <CFormInput type='date' size="sm" id="ndate" value={inputs.ndate} onChange={handleChange} name='ndate' />
                  
              </CTableDataCell>
            </CTableRow>
            </CTable>

         
          {permissions.indexOf("POST_PV") > -1? 
          <div style={{textAlign:'left'}}>
             <LoadingButton  size="small"
       onClick={handleSubmit}
       style={{backgroundColor:'green'}}
       loading={loadingPermit}
       loadingPosition="end"
       variant="contained"
     >
       <span>POST2GL</span>
     </LoadingButton>
    
            </div>:''}
           
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
	 
       <CTableHead>

       <CTableRow >
	  <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === data.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
        <CTableHeaderCell style={{width:'300'}}>DATE</CTableHeaderCell>
        <CTableHeaderCell style={{width:'200px'}}>SERVICE_NAME</CTableHeaderCell>
    <CTableHeaderCell>SOURCE</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	            <CTableHeaderCell>BALANCE</CTableHeaderCell>
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} /> 
       {
        
         data.length===0? '': data.map((item, index)=>{
          
          bal = bal + (item.amount)
		 return (
            <CTableRow key={index}>
              <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
       <CTableDataCell>{moment(item.updatedAt).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>
       <CTableDataCell>{item.originalname}</CTableDataCell>
     <CTableDataCell>{(item.name)}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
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
		<CTableDataCell><b>{formatCurreny.format( bal)}</b></CTableDataCell>
     </CTableRow> 
      </CTableBody>
       </CTable>
        <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
        <CFormInput type="hidden" name="ewallet" id="ewallet" value={ewallet} />
</div>

 </>
}
      
      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      
        
        
       
       
    )
}

export default ViewPost;