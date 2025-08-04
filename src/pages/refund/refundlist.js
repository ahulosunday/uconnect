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
import Refunded from './refunded';
import formatDate from '../../components/formatDate';
import CustomizedMenus from '../payment/inner-menu';
import moment from 'moment'
import { internal_processStyles } from '@mui/styled-engine';
const ListRefund = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
		const state = useLocation().state
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [checked, setChecked] = useState([])
   const [check, setCheck] = useState(true)
   const [ inputs, setInputs ] = useState({
    sdate: formatDate(new Date()),  edate: formatDate(new Date())
   })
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
     await app.get(`/payment/refund/${state}/0/1/${inputs.sdate}/${inputs.edate}`)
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

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: data.filter((item) =>
    item.service_name.toLowerCase().includes(search.toLowerCase())
  ),
};
const handleCheckAllChange = (e) => {
	setChecked( e.target.checked ? datas.nodes.map((c) => c.id) : []);
  };
  
  const handlelevelChange = (e, c) => {
	setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
  };
  const handleClickOpen = () => {
	
    setOpen(true);
  };
  const handleCheck = (e) => {
    setCheck(e.target.checked)
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleView = async e =>{
    setCount(Math.floor(Math.random() * 10))
  
  }
  const handleSubmit = async()=>{
    if(checked.length !== 0){
    const  arr = document.getElementById('permlist').value
    const  checkeds = arr?.split(',')
    var sum = 0
if(checkeds.length !== 0){
  const obj = checkeds.map((item)=>{
   let amt = document.getElementById('amt_'+ item).value
   sum = sum + parseFloat(amt)
    setSumTotal(sum);
   
  })
  handleClickOpen()
}
    }
  }

  const handlePay = async()=>{
    try{
    let narration = document.getElementById('narration').value
      let bank_id = document.getElementById('bank_id').value
      let mode = document.getElementById('mode').value
      if(bank_id !== '' || mode !== '' || narration !== ''){
        const  arr = document.getElementById('permlist').value
    const  checkeds = arr.split(',')
    const obj = checkeds.map((item)=>{
      let qty = document.getElementById('qty_'+ item).value
      let amt = document.getElementById('amt_'+ item).value
      let name = document.getElementById('name_'+ item).value
     
      return Object.assign({
      pid: item,
      refid: state,
      qty: qty,
      amount: amt,
      narration: narration + '[ @' + name + ']',
      tablename: 'patients',
      bank: bank_id,
      uid: currentUser.id,
      mode: mode,
      name: user.hospital_id + '_' + user.firstname + '_' + user.lastname,
      phone:user.phone,
      })
    
     })
     await app.post('/refund/bulkCreate', {data: obj, chk: check}).then(res=>{
      setCount(Math.floor(Math.random() * 10))
     showToastMessage('Transaction complete  with status:' + res.statusText, 'success')
     navigate('/print-receipt/refund/', {state: state + '&' + res.data[0].batchno + '&' + mode})
     }).catch(err=>{
     showToastMessage(err, 'error')
     })
    }
    
    }
    catch(err){
      showToastMessage(err, 'error')
    }
   
  }

    return (
           <CRow >
            <>
            <Dialog open={open}>
			<DialogTitle>Please refund the selected Amount</DialogTitle>
			<DialogContent>
        <CRow>
          <CCol>
            Selected  Amount
            <CFormInput type='text' value={formatCurreny.format(sumTotal)} />
          </CCol>
        </CRow>
        <CRow>
          <CCol>
          Narration
            <CFormTextarea name='narration' id='narration'></CFormTextarea>
          </CCol>
        </CRow>
        <CRow>
          <CCol>
            Bank Used
            	<CFormSelect name='bank_id' id='bank_id'>
              <option value={0}>--select--</option>
			{
				bank.length === 0?'': bank.map((item)=>(
					<option key={item.id} value={item.id}>{item.acc_number + ''+ item.acc_name}</option>
				))
			}
              </CFormSelect>
          </CCol>
        </CRow>
        <CRow>
          <CCol>
           Mode of payment
            	<CFormSelect name='mode' id='mode'>
                <option value={'POS'}>POS</option>
                <option value={'Cash'}>Cash</option>
                <option value={'Transfer'}>Transfer</option>
              </CFormSelect>
          </CCol>
        </CRow>
        <CRow>
          <CCol>
            <br />
          <CFormSwitch
                label="Refund this amount to deposit account"
                id="formSwitchCheckChecked"
                onClick={handleCheck} name='chbox'
                
              />
          </CCol>
        </CRow>
		
			</DialogContent>
			<DialogActions>
			  <Button onClick={handleClose}>Close</Button>
			 <Button onClick={handlePay}>Submit</Button>
			</DialogActions>
		  </Dialog>
            </>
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

            <DocsExample href="refund/add" add="Transaction" showAdd={canAdd}></DocsExample>
            <div style={{textAlign: 'right'}}>   <CustomizedMenus state={state} /></div>
            <CTable>
           <CTableRow>
         <CTableDataCell>Start Date<CFormInput type='date' name='sdate' value={inputs.sdate}  onChange={handleChange} /></CTableDataCell>
         <CTableDataCell>End Date<CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
         <CTableDataCell><br /><CButton onClick={handleView}>View</CButton> </CTableDataCell>
        
       </CTableRow>
           </CTable>
            <p style={{textAlign:'right'}}><CButton className="edit" type='button' onClick={handleSubmit}>Refund the selected items</CButton></p>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       <CTableHead>
       <CTableRow >
	  
        <CTableHeaderCell>DATE_ISSUED</CTableHeaderCell>
		<CTableHeaderCell>BATCHNO</CTableHeaderCell>
       <CTableHeaderCell>NAME</CTableHeaderCell>
	   <CTableHeaderCell>QTY_DISPENSED</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	   <CTableHeaderCell>TYPE</CTableHeaderCell>
       <CTableHeaderCell>QTY_RETURNED</CTableHeaderCell>
       <CTableHeaderCell>RETURNED_BY</CTableHeaderCell>
	   <CTableHeaderCell>AMOUNT_RETURNED</CTableHeaderCell>
   
       <CTableHeaderCell></CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         datas.nodes.length===0? '': datas.nodes.map((item, index)=>{

		 return (
            <CTableRow key={index}>
      
       <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell>
	   <CTableDataCell>{item.batch_no}</CTableDataCell>
        <CTableDataCell>{item.service_name}</CTableDataCell>
		<CTableDataCell>{item.qty}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
        <CTableDataCell>{item.service}</CTableDataCell>
		<CTableDataCell><CFormInput type='number' name={'qty_'+ item.id} id={'qty_'+ item.id} onChange={handleChange} value={item.qty_returned > item.qty? item.qty: item.qty_returned }/>
   
    <CFormInput type='hidden' value={item.service_name} name={'name_'+ item.id} id={'name_'+ item.id} />
    </CTableDataCell>
    <CTableDataCell>{item.returned_by}</CTableDataCell>
		<CTableDataCell><CFormInput type='number' value={item.qty_returned > item.qty? item.amount : ((item.amount/item.qty) * item.qty_returned) } name={'amt_'+ item.id} id={'amt_'+ item.id} onChange={handleChange} /></CTableDataCell>
     
       <CTableDataCell>{item.qty_returned ===0? '':<input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/>}</CTableDataCell>
       </CTableRow>
            )
		 })
           
        }
      </CTableBody>
       </CTable>

       <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
      
      </CCardBody>
    
      <Refunded state={state} />
      
      </CCard>
      
      </CCol>
      </CRow>
      
      
        
        
       
       
    )
}

export default ListRefund;