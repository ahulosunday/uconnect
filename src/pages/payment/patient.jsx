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
import LoadImaging from './loadimaging';
import LoadTest from './loadtest';
import Loadservice from './loadservice';
import Loadadditional_item from './loadadditionalitem';
import moment from 'moment';
import Paynows from './paynow';
import CustomizedMenus from './inner-menu';
 function CustomTabPanel(props){
const { children, value,index, ...other} = props;
return(
  <div role='tabpanel'
  hidden ={value !== index}
  id={`simple-tabpanel-${index}`}
  aria-labelledby={`simple-tab-${index}`}
  {...other}>
{value === index && (<Box sx={{p:3}}>
  <Typography>{children}</Typography>
</Box>
)}
  </div>
);
 }
 CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
 };
 function allayProps(index){
  return{
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,

  };
 }
const PatientPayment = ()=>{
  const [patient, setPatient] = useState([]);
  const [page, setPage] = React.useState(1);
  const [data, setData] = useState([]);
  const [drug, setDrug] = useState([]);
  const [investigation, setInvestigation] = useState([]);
  const [arrData, setArrData] = useState([])
  const [checked, setChecked] = useState([])
  const [hmo, setHmo] = useState([])
  const state = useLocation().state
const {currentUser, permissions } = useContext(AuthContext);
const navigate = useNavigate()
const [loading, setLoading] = useState(false)
const [values, setValues] = useState(0)
const [sumAmount, setSumAmount] = useState(0)
const [counter, setCounter] = useState(0)
const [cartCount, setCartCount] = useState(0)
const [loadingPermit, setLoadingPermit] = useState(false)
const [setper, setPerson]= useState([])
  const [loadingSubmit, setLoadingSubmit] = useState(false)
const handleChanges = (event, newValue) =>{
  setValues(newValue);
};

useEffect(()=>{
  if(!(permissions.indexOf("MAKE_PAYMENT") > -1) || !currentUser){
    navigate('/')
  }
  const loadpatient = async e =>{
    try{ 

    
          await app.get(`/patient/hmo/${state}`)
          .then(res=>{
           setPatient(res.data)
          
          })
          .catch(err=>{
          // showToastMessage('Unable to load data, reasons:'+err, 'error')
          })
          
       }catch(err){
           // showToastMessage('Unable to load data, reason:'+ err, 'error')
           }
           
       }
       
       loadpatient();
       const one = async ( e )=>{
        await app.get(`/users`).then(erp=>{
         setPerson(erp.data)
        }).catch(errs=>{
      
        })
       }
       one()
       const loadDrugs = async e =>{
        try{ 
          setLoading(true)
              await app.get(`/prescribeddrug/${state}/1/2/3`)
              .then(res=>{
               setDrug(res.data)
               setLoading(false)
               

              })
              .catch(err=>{
               showToastMessage('Unable to load data, reasons:'+err, 'error')
              })
              
           }catch(err){
               // showToastMessage('Unable to load data, reason:'+ err, 'error')
               }
               
           }
           
           loadDrugs();
       
         const loadCart = async()=>{
          await app.get(`/cart/${state}/${'patient'}/${page}/${per_page}`)
          .then(res=>{
            setCartCount(res.data.totalItems);
          })
          .catch(err=>{

          });
         } 
       loadCart();
       const getAmount = async()=>{
        await app.get(`/cart/${state}/1`).then(res=>{
          setSumAmount(res.data[0].total_amount)
        }).catch(err=>{
      
        })
      }
      getAmount()
}, [state, counter, currentUser, permissions, navigate]);


const childToParent = (childdata) => {
  setSumAmount(sumAmount + parseFloat(childdata));
  setCounter(Math.floor(Math.random() * 10))
}
const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? drug.map((c) => c.id) : []);
};

const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
};

//------------------------------
const handleSubmit = async()=>{
  setLoadingSubmit(true)
  const Dvalued = document.getElementById('permlist').value;
   if(Dvalued === ''){
    showToastMessage('Please atleast 1 item')
  }
  else{
    await app.get(`/cart/${state}/1`).then(res=>{
      setSumAmount(res.data[0].total_amount)
    }).catch(err=>{
  
    })
    await app.get(`/prescribeddrug/amount/${Dvalued}/1/2`).then(val=>{
     setCounter(Math.floor(Math.random() * 10))
    setLoadingSubmit(false)
    }).catch(errs=>{
      showToastMessage(errs, 'error')
      setLoadingSubmit(false)
      setCounter(Math.floor(Math.random() * 10))
         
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
   
         await app.put(`/prescribeddrug/permitted/${listv}/1/2/3/4`,{
          permittedby:currentUser.id, permitted_date: moment.now()})
  .then(res=>{ 
   
    setCounter(Math.floor(Math.random() * 10))
    setLoadingPermit(false)
   
  })
  .catch(err=>{
  
  })
}
}

const handleDelete = async()=>{
 await app.delete(`/cart/${state}/${'patient'}`)
.then(res=>{
  setCounter(Math.floor(Math.random() * 10))
  showToastMessage('Selected item(s) emptied...', 'info')
  setSumAmount(0)
})
}

const handlePay = async()=>{
  navigate('/paynow/0',{state: state})
}
//--------------------------------------------

	return(
<CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}><h3>{patient?.firstname + ' ' + patient?.lastname + ' ' + patient?.hospital_id}</h3></strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
            View transaction information  <h4>Selected Amount: {formatCurreny.format(sumAmount)}</h4>
           {cartCount === 0?'':<> 
            <Button onClick={handlePay}>Pay Now</Button>
            |
            <Button onClick={handleDelete} style={{backgroundColor:'red', color:'white'}}>Empty selected Item({cartCount})</Button></>}
            </p>
       
            <DocsExample href={'drug/add/'} add="PATIENT TRANSACTION DETAILS">
         <div style={{textAlign: 'right'}}>   <CustomizedMenus state={state} /></div>
				<Box>
					<CRow>
						
						<CCol>
							Hospital Code: <b>{patient?.hospital_id}</b>
						</CCol>
						<CCol>
							Mobile No#: <b>{patient?.phone}</b>
						</CCol>
          
					</CRow>
					<hr />
				</Box>
              <Box sx={{width: '100%'}}>
              <Box sx={{borderBottom:1, borderColor: 'divider'}}>
                <Tabs value={values} onChange={handleChanges} aria-label='basic tabs example'>
                <Tab label='Drugs' {...allayProps(0)} />
                <Tab label='Investigation' {...allayProps(1)} />
                <Tab label='Services' {...allayProps(2)} />
                <Tab label='Tests' {...allayProps(3)} />
                <Tab label='Additional Items' {...allayProps(4)} />
    
                </Tabs>
</Box>
<CustomTabPanel value={values} index={0}>
<CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === drug.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
       <CTableHeaderCell>CODE   </CTableHeaderCell>
       <CTableHeaderCell>DRUG_NAME</CTableHeaderCell>
       <CTableHeaderCell>DRUG_CATEGORY</CTableHeaderCell>
       <CTableHeaderCell>DRUG_TYPE</CTableHeaderCell>
       <CTableHeaderCell>QTY_PRESCRIBED</CTableHeaderCell>
       <CTableHeaderCell>QTY_DISPENSED</CTableHeaderCell>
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
        
            (drug.length ===0?'':drug.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.drug.code}
             
              </CTableDataCell>
       <CTableDataCell>{item.drug.name}</CTableDataCell>
       <CTableDataCell>{item.drug.type}</CTableDataCell>
       <CTableDataCell>{item.drug_type}</CTableDataCell>
       <CTableDataCell>{item.quantity_prescribed}</CTableDataCell>
       <CTableDataCell>{item.quantity_to_dispense}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.total_price)}</CTableDataCell>
       <CTableDataCell>{item.billing_status}</CTableDataCell>
       <CTableDataCell>{item.payment_status ==='Permitted'? <em style={{backgroundColor:'gold'}}>{item.payment_status}</em>: <em>{item.payment_status}</em>}</CTableDataCell>
       <CTableDataCell>{setper.map((i)=>{
        return (i.id === parseInt(item.permittedby)? i.email: '')
                
})}</CTableDataCell>
       <CTableDataCell>{moment(item.permitted_date).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}   </CTableDataCell>
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       {drug.length ===0?'':
       <Stack direction="row" spacing={1}> <LoadingButton  size="small"
          onClick={handleSubmit }
          endIcon={<SendIcon />}
          loading={loadingSubmit}
          loadingPosition="end"
          variant="contained"
        >
          <span>Continue</span>
        </LoadingButton> <LoadingButton  size="small"
          onClick={handlePermit }
          style={{backgroundColor:'gold'}}
          loading={loadingPermit}
          loadingPosition="end"
          variant="contained"
        >
          <span>Permit</span>
        </LoadingButton>
        <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
       </Stack> 
}
  </CustomTabPanel>
<CustomTabPanel value={values} index={1}>
<LoadImaging childToParent={childToParent}/>
</CustomTabPanel>
<CustomTabPanel value={values} index={2}>
<Loadservice  childToParent={childToParent} />
</CustomTabPanel>
<CustomTabPanel value={values} index={3}>
<LoadTest childToParent={childToParent} />
</CustomTabPanel>
<CustomTabPanel value={values} index={4}>
<Loadadditional_item  childToParent={childToParent} />
</CustomTabPanel>

</Box>
     
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
  )
}
export default PatientPayment