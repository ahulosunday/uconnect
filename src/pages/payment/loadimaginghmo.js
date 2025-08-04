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

const LoadImagingHmo = ({childToParent})=>{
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
  const [setper,  setPerson] = useState([])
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
    const loadInvestigation = async e =>{
      try{ 
        setLoading(true)
            await app.get(`/prescribedimaging/hmo/${state}/1/2/3/4`)
            .then(res=>{
             setImaging(res.data)
             setLoading(false)

            })
            .catch(err=>{
            // showToastMessage('Unable to load data, reasons:'+err, 'error')
            })
            
         }catch(err){
             // showToastMessage('Unable to load data, reason:'+ err, 'error')
             }
             
         }
         loadInvestigation();
  }, [state, counter, currentUser, permissions, navigate])

  const handleCheckAllChange = (e) => {
	setChecked( e.target.checked ? imaging.map((c) => c.id) : []);
  };
  //------------------------------------------
  const handleSubmit = async()=>{
    setLoadingSubmit(true)
    const Dvalued = document.getElementById('permlist').value;
     if(Dvalued === ''){
      showToastMessage('Please atleast 1 item')
    }
    else{
     await app.get(`/prescribedimaging/sum/${Dvalued}/1/2`).then(async res=>{
      childToParent(res.data[0].amount)
      await app.get(`/prescribedimaging/amount/${Dvalued}/1/2`).then(val=>{
       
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
        await app.put(`/prescribedimaging/permitted/${listv}/1/2/3/4`,{permittedby:currentUser.id, permitted_date: moment.now()})
    .then(res=>{
      setCounter(Math.floor(Math.random() * 10))
      setLoadingPermit(false)
     
    })
    .catch(err=>{
    
    })
  }
  }
  //---------------------------------------
  const handlelevelChange = (e, c) => {
	setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item)=> item !== c.id));
  }

	return(
    <>


		<CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === imaging.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
       <CTableHeaderCell>Code</CTableHeaderCell>
       <CTableHeaderCell>IMAGING_NAME</CTableHeaderCell>
       <CTableHeaderCell>INVESTIFGATION_NAME</CTableHeaderCell>
       <CTableHeaderCell>INVESTIGATION_TYPE</CTableHeaderCell>
       <CTableHeaderCell>UNIT_PRICE</CTableHeaderCell>
	   <CTableHeaderCell>PRICE</CTableHeaderCell>
     <CTableHeaderCell>BILLED?</CTableHeaderCell>
     <CTableHeaderCell>INVESTIGATION_GROUP</CTableHeaderCell>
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
        
            (imaging.length ===0?'':imaging.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.investigation.code}</CTableDataCell>
       <CTableDataCell>{item.imaging.name}</CTableDataCell>
       <CTableDataCell>{item.investigation.name}</CTableDataCell>
       <CTableDataCell>{item.investigation_type}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.price)}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.price)}</CTableDataCell>
       <CTableDataCell>{item.billing_status}</CTableDataCell>
       <CTableDataCell>{item.investigation_group}</CTableDataCell>
       <CTableDataCell>{item.payment_status ==='Permitted'? <em style={{backgroundColor:'gold'}}>{item.payment_status}</em>: <em>{item.payment_status}</em>}</CTableDataCell>
       <CTableDataCell>{setper.map((i)=>{
        return (i.id === parseInt(item.permittedby)? i.email: '')
                
})}</CTableDataCell>
       <CTableHeaderCell>{moment(item.permitted_date).format('MMMM Do YYYY')}</CTableHeaderCell>
       <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell>
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       {imaging.length ===0?'':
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
export default LoadImagingHmo