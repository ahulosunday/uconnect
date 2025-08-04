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
import LoadImagingHmo from './loadimaginghmo';
import LoadTestHmo from './loadtesthmo';
import LoadserviceHmo from './loadservicehmo';
import Loadadditional_itemHmo from './loadadditionalitemhmo';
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
const DependantPayment = ()=>{
  const [dependant, setDependant] = useState([]);
  const [page, setPage] = React.useState(1);
  const [data, setData] = useState([]);
  const [drug, setDrug] = useState([]);
  const [investigation, setInvestigation] = useState([]);
  const [arrData, setArrData] = useState([])
  const [checked, setChecked] = useState([])
  const [hmo, setHmo] = useState([])
  const [insurance,  setInsurance] = useState([])
  const state = useLocation().state
const {currentUser, permissions } = useContext(AuthContext);
const navigate = useNavigate()
const [loading, setLoading] = useState(false)
const [values, setValues] = useState(0)
const [sumAmount, setSumAmount] = useState(0)
const [counter, setCounter] = useState(0)
const [cartCount, setCartCount] = useState(0)
const [loadingPermit, setLoadingPermit] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [setper, setPerson]= useState([])
const handleChanges = (event, newValue) =>{
  setValues(newValue);
};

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
  const loaddependant = async e =>{
    try{ 

    
          await app.get(`/patient/${state}`)
          .then( async res=>{
           setDependant(res.data)
           await app.get(`/patient-insurance/1/${state}`).then(resp=>{
            setHmo(resp.data.hmo)
            setInsurance(resp.data.insurance)
           }).catch(errs=>{

           })
          })
          .catch(err=>{
          // showToastMessage('Unable to load data, reasons:'+err, 'error')
          })
          
       }catch(err){
           // showToastMessage('Unable to load data, reason:'+ err, 'error')
           }
           
       }
       
       loaddependant();
     
       const loadDrugs = async e =>{
        try{ 
          setLoading(true)
              await app.get(`/prescribeddrug/${state}/1/2/3/4`)
              .then(res=>{
               setDrug(res.data)
               setLoading(false)

              })
              .catch(err=>{
                setLoading(false)
               showToastMessage('Unable to load data, reasons:'+err, 'error')
              })
              
           }catch(err){
            setLoading(false)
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
 
  const Dvalued = document.getElementById('permlist').value;
   if(Dvalued === ''){
    showToastMessage('Please atleast 1 item', 'error')
  }
  else{
    setLoadingSubmit(true)
      await app.get(`/cart/${state}/1`).then(res=>{
        setSumAmount(res.data[0].total_amount)
      }).catch(err=>{
        setLoadingSubmit(false)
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
    showToastMessage('Please atleast 1 item', 'error')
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
  try{
 await app.delete(`/cart/${state}/${'patient'}`)
.then(res=>{
  setCounter(Math.floor(Math.random() * 10))
  showToastMessage('Selected item(s) emptied...', 'info')
  setSumAmount(0)
}).catch(err={

})
  }
  catch(err){
    showToastMessage(err, 'info')
  }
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
            <strong style={{color:'white'}}><h3>{dependant?.firstname + ' ' + dependant?.lastname}</h3></strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
            View transaction information  <h4>Selected Amount: {formatCurreny.format(sumAmount)}</h4>
           {cartCount === 0?'':<> 
            <Button onClick={handlePay}>Pay Now</Button>
            |
            <Button onClick={handleDelete} style={{backgroundColor:'red', color:'white'}}>Empty selected Item({cartCount})</Button></>}
            </p>
       
            <DocsExample href={'drug/add/'} add="DEPENDANT TRANSACTION DETAILS">
            <div style={{textAlign: 'right'}}>   <CustomizedMenus state={state} /></div>
				<Box>
					<CRow>
						
						<CCol>
							Hospital Code:<b>{dependant?.hospital_id}</b>
						</CCol>
						<CCol>
							Mobile No#: <b>{dependant?.phone}</b>
						</CCol>
           {hmo? <>
            <CCol>Insurance:<b>{insurance?.name}</b></CCol>
           <CCol>
							Hmo: <b>{hmo?.name} [{hmo?.hmo_num}]</b> 
						</CCol>
           </>:''}
					</CRow>
					<hr />
				</Box>
              <Box sx={{width: '100%'}}>
              <Box sx={{borderBottom:1, borderColor: 'divider'}}>
                <Tabs value={values} onChange={handleChanges} aria-label='basic tabs example'>
                <Tab label='Drugs' {...allayProps(0)} />
                <Tab label='Imagings' {...allayProps(1)} />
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
       <CTableHeaderCell>Code</CTableHeaderCell>
       <CTableHeaderCell>DRUG_NAME</CTableHeaderCell>
       <CTableHeaderCell>QTY</CTableHeaderCell>
       <CTableHeaderCell>UNIT_PRICE</CTableHeaderCell>
	   <CTableHeaderCell>PRICE</CTableHeaderCell>
     <CTableHeaderCell>BILLED?</CTableHeaderCell>
     <CTableHeaderCell>PAYMENT_STATUS</CTableHeaderCell>
     <CTableHeaderCell>PERMITTED</CTableHeaderCell>
     <CTableHeaderCell>PERMIT DATE</CTableHeaderCell>
     <CTableHeaderCell>CREATED_DATE</CTableHeaderCell>
       <CTableHeaderCell>LAST_UPDATED</CTableHeaderCell>
       
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = {loading} />
       {
        
            (drug.length ===0?'':drug.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.drug.code}</CTableDataCell>
       <CTableDataCell>{item.drug.name}</CTableDataCell>
       <CTableDataCell>{item.quantity_to_dispense}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.total_price)}</CTableDataCell>
       <CTableDataCell>{formatCurreny.format(item.total_price)}</CTableDataCell>
       <CTableDataCell>{item.billing_status}</CTableDataCell>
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
<LoadImagingHmo childToParent={childToParent}/>
</CustomTabPanel>
<CustomTabPanel value={values} index={2}>
<LoadserviceHmo  childToParent={childToParent} />
</CustomTabPanel>
<CustomTabPanel value={values} index={3}>
<LoadTestHmo childToParent={childToParent} />
</CustomTabPanel>
<CustomTabPanel value={values} index={4}>
<Loadadditional_itemHmo  childToParent={childToParent} />
</CustomTabPanel>

</Box>
     
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
  )
}
export default DependantPayment