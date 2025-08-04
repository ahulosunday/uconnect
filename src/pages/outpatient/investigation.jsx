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
const OutpatientInvestigation =({childToParent})=>{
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
  const [inputs, setInputs] = useState({
	id: '', price: 0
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
		   const load = async()=>{
			await app.get(`/cart/${state}/1/outpatient`).then(res=>{
				setData(res.data[0].total_amount)
			  }).catch(err=>{
			
			  })
		 }
		 load()
     const getUser = async() =>{
       await app.get(`/outpts/${state}`).then(res=>{
        setUser(res.data)
       }).catch(err=>{

       })
     }
     getUser()
     
  }, [state, counter, currentUser, permissions, navigate]);

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}
   const handlePick = async()=>{
	await app.get(`/investigation/${inputs.id.split(' ')[0]}`).then(res=>{
     setValues(res.data.price)
   
	}).catch(err=>{

	})
   }
   const handleAdd = async ()=>{
	if((parseFloat(values) - parseFloat(inputs.price) !== 0)){

		showToastMessage('You are NOT allowed, check the amount paid and try again', 'error')
	}
	else{
	const obj = Object.assign({
			tableid:inputs.id.split(' ')[0],
			tablename: 'Outpts_Investigations',
			amount: inputs.price,
			pid: state,
			patient_table: 'outpatient',
			service_id:inputs.id.split(' ')[0]
  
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
Select Test
<input type="text" list="test" id="ids" name='id' onChange={handleChange} onBlur={handlePick} style={{width: '100%', border:'none'}} />
	<datalist id="test">
	{test.map((item)=>(
	<option key={item.id} id={item.id} value={item.id + ' ' + item.name +' ---> ' + formatCurreny.format(item.price) } />
	))}
	</datalist>
	</CCol>
<CCol xs={12} xl={6}>
Default Amount
<CFormInput type='text' name='default' value={formatCurreny.format(values)} />
	</CCol>
</CRow>
<CRow>
	<CCol xs={12} xl={6}>
Amount Paid
<CFormInput type='number' name='price' onChange={handleChange} />
	</CCol>

<CCol xs={12} xl={6}>
	<br />
	<p><CButton onClick={handleAdd}>Add to tray</CButton><Link to={'/antenatal/payment/1'} state={state}><CButton color="success">Done</CButton></Link></p>

	</CCol>
</CRow>

</DocsExample>

    </>
 
	)
}
export default OutpatientInvestigation