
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

const ListRefundOutpatient = () =>{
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
   const [ inputs, setInputs ] = useState({
    amount:0, qty:0
   })
   const [error, setError] = useState('')
   const [bank, setBank] = useState([])
   const [count, setCount] = useState(0)
useEffect(()=>{
    if(!(permissions.indexOf("MAKE_REFUND_OUTPATIENT") > -1) || state === null ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("MAKE_REFUND_OUTPATIENT") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/outpts/${state}`)
		.then(res =>{
		   setUser(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }

	getUser()
 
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


  const handleSearch = async e =>{
    try{
       await app.get(`/payment/getAllWithBatchnoAndUid/${e.target.value}/${state}`).then(res=>{
        setData(res.data)
       }).catch(errs=>{

       })
    }
    catch(err){

    }
  }
  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
  var qty1 = document.getElementById('qty1_'+ e.target.name.split('_')[1] ).value
  if(qty1 < e.target.value){
    document.getElementById('amt_'+ e.target.name.split('_')[1] ).value  = 0
  }
  else{
    var uprice = document.getElementById('unit_'+ e.target.name.split('_')[1] ).value
    document.getElementById('amt_'+ e.target.name.split('_')[1] ).value  = (parseFloat(e.target.value) * parseFloat(uprice))? (parseFloat(e.target.value) * parseFloat(uprice)): 0

  }
  
} 
  const handlelevelChange = (e, c) => {
	setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
  };
  const handleClickOpen = () => {
	
    setOpen(true);
  };
 
  const handleClose = () => {
    setOpen(false);
  };
 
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
    let narration = document.getElementById('narration').value;
      let bank_id = document.getElementById('bank_id').value;
      let mode = document.getElementById('mode').value;
      let selectedAmount = document.getElementById('selectedAmount').value;
      if((bank_id === '' || mode === '') || ( narration === '' || isNaN(selectedAmount))){
       showToastMessage('Please fill the form correctly and try again ...', 'error')
      }
      else{
    const  arr = document.getElementById('permlist').value
    const  checkeds = arr.split(',')
    const obj = checkeds.map((item)=>{
      let qty = document.getElementById('qty_'+ item).value
      let amt = document.getElementById('amt_'+ item).value
      let name = document.getElementById('name_'+ item).value
      let service_id = document.getElementById('id_'+ item).value
      return Object.assign({
      pid: item,
      refid: state,
      qty: qty,
      amount: amt,
      narration: narration + '[ @' + name.split('_')[1] + '( Ref_no#: '+ service_id + ') ]',
      tablename: 'Outpatients',
      bank: bank_id,
      uid: currentUser.id,
      mode: mode,
      name: user.outpt_id + '_' + user.name ,
      phone:user.phone,
      })
    
     })
     await app.post('/refund/bulkCreate', {data: obj, chk: false}).then(res=>{
      setCount(Math.floor(Math.random() * 10))
     showToastMessage('Transaction complete  with status:' + res.statusText, 'success')
     navigate('/print-out-patient-refund/1/2', {state: state + '&' + res.data[0].batchno + '&' + mode})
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
			<DialogTitle>Please refund the selected Transaction(s). <br /><em style={{color:'red'}}> Note that this operation CAN NOT be repeated ...</em></DialogTitle>
			<DialogContent>
        <CRow>
          <CCol>
            Selected  Amount
            <CFormInput type='text' value={formatCurreny.format(sumTotal)}  />
             <CFormInput type='hidden' value={sumTotal}  id='selectedAmount'/>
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
            <strong style={{color:'white'}}>LIST OF TRANSACTION FOR [ <b> {user.name}</b> ]</strong>
          </CCardHeader>
          {
    user.length !==0?
          <CCardBody>
    

            <DocsExample href="refund/add" add="List of transactions" showAdd={canAdd}>
                 <CFormInput type='text' name='batchno' placeholder='Enter the batch number or receipt number' onChange={handleSearch} />
            </DocsExample>
            <p style={{textAlign:'right'}}><CButton className="edit" style={{color:'white'}} color='danger' type='button' onClick={handleSubmit}>Refund the selected items</CButton></p>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
       <CTableHead>
       <CTableRow >
	
        <CTableHeaderCell>DATE</CTableHeaderCell>
		<CTableHeaderCell>RECEIPT_NO#</CTableHeaderCell>
       <CTableHeaderCell>CATEGORY</CTableHeaderCell>
	   <CTableHeaderCell>QTY</CTableHeaderCell>
       <CTableHeaderCell>AMOUNT</CTableHeaderCell>
	  
       <CTableHeaderCell>QTY_RETURNED</CTableHeaderCell>
       <CTableHeaderCell>UNIT_PRICE</CTableHeaderCell>
	   <CTableHeaderCell>AMOUNT_RETURNED</CTableHeaderCell>
   
       <CTableHeaderCell></CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} />
       {
        
         data.length===0? '': data.map((item, index)=>{
     if(item.isconfirm > 0) return false
     else
		 return (
            <CTableRow key={index}>
      
       <CTableDataCell>{item.createdAt}</CTableDataCell>
	   <CTableDataCell>{item.batch_no}</CTableDataCell>
        <CTableDataCell>{item.service_name.split('_')[1]}</CTableDataCell>
		<CTableDataCell>{item.name.split('_')[0]}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
		<CTableDataCell><CFormInput type='number' name={'qty_'+ item.id} id={'qty_'+ item.id} onChange={handleChange}/>
   <CFormInput type='hidden' value={item.name.split('_')[0]} name={'qty1_'+ item.id} id={'qty1_'+ item.id} />
 <CFormInput type='hidden' value={item.amount/item.name.split('_')[0]} name={'unit_'+ item.id} id={'unit_'+ item.id} />
  <CFormInput type='hidden' value={item.service_name} name={'name_'+ item.id} id={'name_'+ item.id} />
  <CFormInput type='hidden' value={item.service_id} name={'id_'+ item.id} id={'id_'+ item.id} />
 
 
   </CTableDataCell>
    <CTableDataCell>{(item.amount/item.name.split('_')[0])}</CTableDataCell>
		<CTableDataCell><CFormInput type='text' readOnly name={'amt_'+ item.id} id={'amt_'+ item.id} /></CTableDataCell>
     
       <CTableDataCell>{item.id ===0? '':<input type="checkbox" id={item.id}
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
      
      </CCardBody>: ''}
      
      </CCard>
      
      </CCol>
      </CRow>
      
      
        
        
       
       
    )
}

export default ListRefundOutpatient;