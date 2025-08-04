import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {AuthContext} from "../../context/authContext";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import { Pagination, Stack, Table } from '@mui/material';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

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
import EwalletPatient from './ewallet_patient';
import EwalletPatientRefud from './refund';
import EwalletPatientDeposit from './initialdeposit';
import CustomizedMenus from '../payment/inner-menu';
import moment from 'moment';
import Print from '@mui/icons-material/Print';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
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

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const EwalletListPatient = () =>{
  var total =0;
  const [ewallet, setEwallet] = useState(0)
       const [user, setUser] = useState([]);
        const [page, setPage] = React.useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const state = useLocation().state
   const [canAdd, setcanAdd]= useState(false)
   const [value, setValue] = React.useState(0);
   const [amount, setAmount] = React.useState(0)
   
useEffect(()=>{
    if(!(permissions.indexOf("MAKE_DEPOSIT") > -1) ){
        navigate('/')
    }

    const load = e =>{
    if(permissions.indexOf("MAKE_DEPOSIT") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		await app.get(`/patient/${state}`)
		.then(res =>{
		   setUser(res.data)
		 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
	   

	}
getUser();
const loadItem = async e =>{
 try{
     await app.get(`/ewallet/person/1/${state}`)
     .then(res =>{
        setData(res.data)
      setLoading(false)
     })
     .catch(err=>{
        showToastMessage('Error occured while trying to load data! :' + err, 'error')
     })  
    }catch(err){
         showToastMessage('Error occured, reason: ' +err, 'error')
        }
        
    }
  loadItem();
         //===============================
         const getAmount = async() =>{
          try{
              await app.get(`/ewallet/customer/1/${state}/`).then(res=>{
        setEwallet(res.data[0].amount)
              }).catch(err=>{
                
              })
          }
          catch(err){
        
          }
        }
        getAmount()
  }, [currentUser, permissions, navigate, state])

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

    return (
       <DocsExample href="ewallet/add" add={user?.firstname + ' ' + user?.lastname  + ' ' + user?.hospital_id}>
      <Box sx={{ width: '100%' }}>
         <div style={{textAlign: 'right'}}>   <CustomizedMenus state={state} /></div>


   
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
        
          <Tab label="New Deposit" {...a11yProps(0)} />
          <Tab label="Cashout Deposit" {...a11yProps(1)} />
          <Tab label="Initial Deposits" {...a11yProps(2)} />
          <Tab label="Deposit History" {...a11yProps(3)} />
        </Tabs>
      </Box>
  

      <CustomTabPanel value={value} index={0}>
        <EwalletPatient />
      </CustomTabPanel>
     
      <CustomTabPanel value={value} index={1}>
        <EwalletPatientRefud />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <EwalletPatientDeposit />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
               <CTableHead>
               <CTableRow>
              
               <CTableHeaderCell>Value Date</CTableHeaderCell>
              <CTableHeaderCell>Narration</CTableHeaderCell>
               <CTableHeaderCell>Amount</CTableHeaderCell>
               <CTableHeaderCell>Addedby</CTableHeaderCell>
               <CTableHeaderCell></CTableHeaderCell>
               <CTableHeaderCell></CTableHeaderCell>
               </CTableRow>
               </CTableHead>
               <CTableBody>
               {
          data.length ===0? '': data.map((item)=>{
          total = total + item.amt
            return(
              <CTableRow>
<CTableDataCell>
{moment(item.vdate).format('llll')}
</CTableDataCell>
<CTableDataCell>
{item.narration}
</CTableDataCell>
<CTableDataCell>
{formatCurreny.format(item.amt)}
</CTableDataCell>
<CTableDataCell>
{item.user.surname + ' ' + item.user.othername}
</CTableDataCell>
<CTableDataCell>
<Link to={`/Show2Print`} state={'ewallets' + '&' + item.id + '&' + item.tablename} style={{textDecoration:'none', cursor: 'pointer'}}><Print /></Link>
</CTableDataCell>
<CTableDataCell></CTableDataCell>

</CTableRow>
             
            )
          })
         }
<CTableRow>
  <CTableDataCell colSpan={2}>

  </CTableDataCell>
  <CTableHeaderCell>
    {formatCurreny.format(total)}
  </CTableHeaderCell>
  <CTableDataCell colSpan={3}>
  </CTableDataCell>
</CTableRow>
               </CTableBody>
               </CTable>
       
         
         


      </CustomTabPanel>
        </Box>
        </DocsExample>
        )
      
}

export default EwalletListPatient;