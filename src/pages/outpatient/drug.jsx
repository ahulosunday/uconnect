import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box'
import PropTypes from 'prop-types'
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
import moment from 'moment';
const OutpatientDrug =({childToParent})=>{
	const [test, setTest] = useState([]);
  const [user, setUser] = useState([])
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState(0);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
	const state = useLocation().state
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [values, setValues] = useState(0)
  const [counter, setCounter] = useState(0)
  const [inventory, setInventory] =  useState([])
  const [drugs, setDrugs] = useState([])
  const [drugAmount, setDrugAmount] = useState([])
  const [inputs, setInputs] = useState({
	drug_id: '', price: 0, qty: 0
  })

  useEffect(()=>{
    if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
      navigate('/')
    }
	const loadTest = async e =>{
        try{ 
          setLoading(true)
              await app.get(`/investigation/`)
              .then(res=>{
               setTest(res.data)
               setLoading(false)
              })
              .catch(err=>{
				setLoading(false)
               //showToastMessage('Unable to load data, reasons:'+err, 'error')
              })
              
           }catch(err){
			setLoading(false)
               // showToastMessage('Unable to load data, reason:'+ err, 'error')
               }
               
           }
		   loadTest();
       const loadInventory = async()=>{
        try{
        await app.get(`/inventory/`).then(res=>{
          setInventory(res.data)
          }).catch(err=>{
        
          })
        }
        catch(err){}
       }
       loadInventory()
		   const load = async()=>{
			await app.get(`/cart/${state}/1/outpatient`).then(res=>{
				setData(res.data[0].total_amount)
			  }).catch(err=>{
			
			  })
		 }
		 load()
     const getUser = async() =>{
      try{
       await app.get(`/outpts/${state}`).then(res=>{
        setUser(res.data)
       }).catch(err=>{

       })
      }
      catch(err){}
     }
     getUser()
     
  }, [state, counter, currentUser, permissions, navigate]);

  const getDrugs = async e =>{
    const inventory_id = e.target.value
    await app.get(`/inventory-item/${inventory_id}/inventory/1/2`).then(res=>{
      setDrugs(res.data)
     }).catch(err=>{

     })
  }
  const getDrugAmount = async e =>{
    const id = e.target.value
    await app.get(`/inventory-item/${id}/1/2/3/4/5`).then(res=>{
      setDrugAmount(res.data)
     }).catch(err=>{

     })
   
  }
  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}

   const handleAdd = async ()=>{
    var drug_id = document.getElementById('drug_id').value
    var qty = document.getElementById('qty').value
    var price = document.getElementById('price').value
	if((parseFloat(drugAmount.selling_price * qty) - parseFloat(price) !== 0)){
		showToastMessage('You are NOT allowed, check the amount paid and try again', 'error')
	}
	else{
	const obj = Object.assign({
			tableid:drug_id,
			tablename: 'Outpts_Drugs',
			amount: price,
			pid: state,
			patient_table: 'outpatient',
			service_id:drug_id,
      qty:qty
  
		  })
		await app.post('/cart/add', obj).then(res=>{
		setCounter(Math.floor(Math.random() * 10))
			showToastMessage('1 record added to the tray: ' + res.statusText, 'success')
		}).catch(err=>{
			showToastMessage('Transaction failed, this item already exist in the selected items ...', 'error')
		})
	}
   }
  
	return(
<>

<DocsExample href={'drug/add/'} add='OUT-PATIENT INVESTIGATION/IMAGING TRANSACTION '>
<p>Name: <b>{user.name}</b> || <Link to={'/payoutpatient/0/out-patient'} state={state}><b>{formatCurreny.format(data)}</b></Link></p>
<CRow>
  <CCol xs={12} xl={6}>
    Inventory 
    <CFormSelect name='inventory_id' onChange={getDrugs}>
      <option value={0}>--select--</option>
      {
        inventory.map((item)=>{
      return(<option value={item.id}>{item.name}</option>)
})
      }
     
    </CFormSelect>
  </CCol>
  <CCol xs={12} xl={6}>
    Drug 
  <CFormSelect name='did' onChange={getDrugAmount}>
    <option value={0}>--select--</option>
      {
        drugs.map((item)=>{
      return(<option value={item.id}>{item.drug.name + '--->' + item.selling_price}</option>)
})
      }
     
    </CFormSelect>

  </CCol>
</CRow>
<CRow>
<CCol xs={12} xl={6}>
Quantity requested
<CFormInput type='number' name='qty'id='qty' onChange={handleChange} />
<CFormInput type='hidden' name='default'  id='default' value={formatCurreny.format(drugAmount.selling_price?? 0)} />
	</CCol>
  <CCol xs={12} xl={6}>
Amount Paid
<CFormInput type='number' name='price' id='price' onChange={handleChange} value={inputs.qty * drugAmount.selling_price?? 0} />
	</CCol>
  

</CRow>
<CRow>


<CCol xs={12} xl={6}>
	<br />
	<p><CButton color="warning" onClick={handleAdd}>Add to tray</CButton> <Link to={'/antenatal/payment/1'} state={state}><CButton color="success">Done</CButton></Link></p>

	</CCol>
  <CCol xs={12} xl={6}>
<CFormInput type='hidden' name='drug_id'id='drug_id' value={drugAmount.drug_id}/>
	</CCol>
</CRow>

</DocsExample>

    </>
 
	)
}
export default OutpatientDrug