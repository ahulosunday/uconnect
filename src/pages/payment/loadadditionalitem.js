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

const Loadadditional_item =({childToParent})=>{
	const [additional_item, setAdditional_item] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
	const state = useLocation().state
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [loadingPermit, setLoadingPermit] = useState(false)
  const [values, setValues] = useState(0)
  const [counter, setCounter] = useState(0)
const [setper, setPerson]= useState([])
  useEffect(()=>{
    if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
      navigate('/')
    }
    const one = async ( e )=>{
      await app.get(`/users`).then(erp=>{
       setPerson(erp.data)
      }).catch(errs=>{
    
      })
     }
     one()
	const loadadditional_item = async e =>{
        try{ 
          setLoading(true)
              await app.get(`/additional-item/get/${state}/1/2/3`)
              .then(res =>{
               setAdditional_item(res.data)
               setLoading(false)
              })
              .catch(err=>{
               //showToastMessage('Unable to load data, reasons:'+err, 'error')
              })
              
           }catch(err){
               // showToastMessage('Unable to load data, reason:'+ err, 'error')
               }
               
           }
		   loadadditional_item();
  }, [state, counter, currentUser, permissions, navigate])

  const handleSubmit = async()=>{
    setLoadingSubmit(true)
    const Dvalued = document.getElementById('permlist').value;
     if(Dvalued === ''){
      showToastMessage('Please atleast 1 item')
    }
    else{
     await app.get(`/additional-item/sum/${Dvalued}/1/2`).then(async res=>{
      childToParent(res.data[0].amount)
      await app.get(`/additional-item/amount/${Dvalued}/1/2`).then(val=>{
      
       setCounter(Math.floor(Math.random() * 10))
      setLoadingSubmit(false)
      }).catch(errs=>{

      })

      
     }).catch(err=>{

     })
   
   
    }
  }
 
  const handlePermit = async()=>{
    const listv = document.getElementById('permlist').value;
    if(listv === ''){
      showToastMessage('Please atleast 1 item')
    }
    else{
      setLoadingPermit(true)
        await app.put(`/additional-item/permitted/${listv}/1/2/3/4`,{permittedby:currentUser.id, permitted_date: moment.now()})
    .then(res=>{
      setCounter(Math.floor(Math.random() * 10))
      setLoadingPermit(false)
     
    })
    .catch(err=>{
    
    })
  }
  }
  
  const handleCheckAllChange = (e) => {
	setChecked( e.target.checked ? additional_item.map((c) => c.id) : []);
  };
  
  const handlelevelChange = (e, c) => {
	setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item)=> item !== c.id));
  }
	
	return(
<>
<CTable striped style={{fontSize:'12px'}} align="middle" responsive>
  
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === additional_item.length}
                onChange={handleCheckAllChange} />
                
                </CTableHeaderCell>
       <CTableHeaderCell>
        CODE</CTableHeaderCell>
       <CTableHeaderCell>NAME</CTableHeaderCell>
       <CTableHeaderCell>TYPE</CTableHeaderCell>
       <CTableHeaderCell>DRUG_CATEGORY</CTableHeaderCell>
     <CTableDataCell>QTY_TO_DISPENSE</CTableDataCell>
     <CTableHeaderCell>PRICE</CTableHeaderCell>
     <CTableHeaderCell>BILLED?</CTableHeaderCell>
	        <CTableHeaderCell>PAYMENT_STATUS</CTableHeaderCell>
          <CTableHeaderCell>PERMITTED</CTableHeaderCell>
          <CTableHeaderCell>PERMITTED DATE</CTableHeaderCell>
     <CTableHeaderCell>CREATED_DATE</CTableHeaderCell>
       <CTableHeaderCell>LAST_UPDATED</CTableHeaderCell>
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (additional_item.length ===0?'':additional_item.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.drug.code}</CTableDataCell>
       <CTableDataCell>{item.drug.name}</CTableDataCell>
       <CTableDataCell>{item.drug.type}</CTableDataCell>
       <CTableDataCell>{item.drug_type}</CTableDataCell>
     <CTableDataCell>{item.quantity_to_dispense}</CTableDataCell>
     <CTableDataCell>{formatCurreny.format(item.total_price)}</CTableDataCell>
       <CTableDataCell>{item.billing_status}</CTableDataCell>
       <CTableDataCell >{item.payment_status ==='Permitted'? <em style={{backgroundColor:'gold'}}>{item.payment_status}</em>: <em>{item.payment_status}</em>}</CTableDataCell>
       <CTableDataCell>{setper.map((i)=>{
        return (i.id === parseInt(item.permittedby)? i.email: '')
                
})}</CTableDataCell>
       <CTableDataCell>{moment(item.permitted_date).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell>
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       {additional_item.length ===0?'':
       <Stack direction="row" spacing={1}> <LoadingButton  size="small"
          onClick={handleSubmit}
          endIcon={<SendIcon />}
          loading={loadingSubmit}
          loadingPosition="end"
          variant="contained"
        >
          <span>Continue</span>
        </LoadingButton> <LoadingButton  size="small"
          onClick={handlePermit}
          style={{backgroundColor:'gold'}}
          loading={loadingPermit}
          loadingPosition="end"
          variant="contained"
        >
          <span>Permit</span>
        </LoadingButton>
      
       </Stack> 
}
       <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
 </>
	)
}
export default Loadadditional_item