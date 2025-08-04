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
import moment from 'moment';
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
import formatDate from '../../components/formatDate';

const UnBillings = ()=>{
  const [imaging, setImaging] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
	const state = useLocation().state
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [loadingPermit, setLoadingPermit] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [values, setValues] = useState(0)
  const [counter, setCounter] = useState(0)
 
  useEffect(()=>{
    if(!(permissions.indexOf("MAKE_BILLINGS") > -1) || !currentUser){
      navigate('/')
    }
    const loadBillings = async e =>{
      try{ 
        setLoading(true)
            await app.get(`/payment/summary/patient/${state}/1/2/billings/1/get/1/`)
            .then(res=>{
             setImaging(res.data)
             setLoading(false)

            })
            .catch(err=>{
           
            })
            
         }catch(err){
             // showToastMessage('Unable to load data, reason:'+ err, 'error')
             }
             
         }
         loadBillings();
  }, [state, counter, currentUser, permissions, navigate])

const handleSubmit = async e =>{
  setCounter(Math.floor(Math.random() * 10))
}

  const handlePermits = async()=>{
    try{
    const listv = document.getElementById('permlists').value;
    if(listv === ''){
      showToastMessage('Please atleast 1 item')
    }
    else{
      setLoadingPermit(true)
      var Drugs = []
      var Consumables = []
      var Investigations = []
      var Services = []
      var Tests = []
	  var arr = [];
	  arr = listv.split(',')
	  if(arr.length !== 0){
      arr.map((item)=>{
        var id = item.split('&')
        switch(id[1]){
          case 'Drugs':
          Drugs.push(id[0])
          break;
          case 'Consumables':
            Consumables.push(id[0])
                     break;
                     case 'Investigations':
            Investigations.push(id[0])
                     break;
                     case 'Services':
            Services.push(id[0])
                     break;
                     case 'Tests':
            Tests.push(id[0])
                     break;

        }
      })
      if(Drugs.length !== 0 ){
        await app.put(`/prescribeddrug/${Drugs}/billings/1/2`,{}).then(res=>{

        }).catch(err=>{

        })
      }
      if(Consumables.length !== 0 ){
        await app.put(`/additional-item/${Consumables}/billings/1/2`,{}).then(res=>{

        }).catch(err=>{

        })
      }
      if(Services.length !== 0 ){
        await app.put(`/prescribedservice/${Services}/billings/1/2`,{}).then(res=>{

        }).catch(err=>{

        })
      }
      if(Investigations.length !== 0 ){
        await app.put(`/prescribedimaging/${Investigations}/billings/1/2`,{}).then(res=>{

        }).catch(err=>{

        })
      }
      if(Tests.length !== 0 ){
        await app.put(`/prescribedtest/${Tests}/billings/1/2`,{}).then(res=>{

        }).catch(err=>{

        })
      }
      setCounter(Math.floor(Math.random() * 10))
      setLoadingPermit(false)
    }
    else{
showToastMessage('Invalid data found!', 'error')
setLoadingPermit(false)
    }
  }
}
catch(err){
  setLoadingPermit(false)
}
  }
  //---------------------------------------
  const handlelevelChange = (e, c) => {
	setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item)=> item !== c.id));
	if(e.target.checked){
		const arr = (e.target.value).split('&')[3]
		setValues(parseFloat(values) + parseFloat(arr))
	}
	else{
		const arr = (e.target.value).split('&')[3]
		setValues(parseFloat(values) - parseFloat(arr))
	}
	
  }

	return(
    <>
 <DocsExample add="Billed awaiting Payment"> 


		<CTable striped style={{fontSize:'12px'}} align="middle" responsive>
		
		
       <CTableHead>
	
       <CTableRow> 
       <CTableHeaderCell>
       </CTableHeaderCell>
       <CTableHeaderCell>Date</CTableHeaderCell>
       <CTableHeaderCell>Description</CTableHeaderCell>
	   <CTableHeaderCell>Service_Name</CTableHeaderCell>
       <CTableHeaderCell>Amount</CTableHeaderCell>
       <CTableHeaderCell>Payment_Status</CTableHeaderCell>
     <CTableHeaderCell>Billed?</CTableHeaderCell>
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (imaging.length ===0?'':imaging.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id +'&' + item.service_name + '&' + item.amount}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{item.name}</CTableDataCell>
	   <CTableDataCell>{item.service_name}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
       <CTableDataCell>{item.payment_status}</CTableDataCell>
       <CTableDataCell>{item.billing_status}</CTableDataCell>
      
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack direction="row" spacing={1}> 
       <LoadingButton  size="small" style={{backgroundColor:'gold'}}
        onClick={handleSubmit}
       endIcon={<SendIcon />}
       loading={loadingPermit}
       loadingPosition="end"
       variant="contained"
     >
       <span>Reload ...</span>
     </LoadingButton>
   { permissions.indexOf("MAKE_UNBILLED") > -1?  
       <LoadingButton  size="small" 
       onClick={handlePermits}
       endIcon={<SendIcon />}
       loading={loadingPermit}
       loadingPosition="end"
       variant="contained"
     >
       <span>Unbilled item(s)</span>
     </LoadingButton> 
: '' }
    </Stack> 

    <CFormInput type="hidden" name="permlists" id="permlists" value={checked.join(",")} />
    </DocsExample>
       </>
	)
}
export default UnBillings