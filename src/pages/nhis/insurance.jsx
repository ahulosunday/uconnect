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
import formatDate from '../../components/formatDate';
import DefaultLogo from '../../img/logo2.png'
import moment from 'moment'
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CustomizedMenus from '../payment/inner-menu';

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
const ViewInsurance = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);

  const [value, setValue] = React.useState(0);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
        const [loading, setLoading] = useState(true)
        const [oneUser, setOneUser] = useState([])
        const [insurance, setinsurance] = useState('')
        const [hmo, setHmo] = useState('')
	   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
   const [canAdd, setcanAdd]= useState(false)
   const [count, setCount] = useState(0)
   const [info, setInfo] = React.useState([])
   const [bf, setBf] = useState(0)
   var bal = 0;
   var bal2 = 0;
   const [ inputs, setInputs ] = useState({
	user: '', sdate: formatDate(new Date()),edate: formatDate(new Date()), hmo:'null'
   })
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_STATEMENT") > -1)){
        navigate('/')
    }
    const info = async()=>{
      try{
    await app.get('/info').then(res=>{
      setInfo(res.data)
    }).catch(err=>{
    
    })
    
      }
      catch(err){
    
      }
     }
     info()
    const load = e =>{
    if(permissions.indexOf("VIEW_STATEMENT") > -1){
      setcanAdd(false) 
    }
    }
    load()
	const getUser = async()=>{
		setLoading(false)
		await app.get(`/insurance/`)
		.then(res =>{
		   setUser(res.data)
			 setLoading(false)
		})
		.catch(err=>{
		   showToastMessage('Error occured while trying to load data! :' + err, 'error')
		})  
		 
	  
	  }
	getUser();

  }, [currentUser, permissions, navigate, count])

  const handleChange = e =>{
	setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
	
}

const handleChanges = (event, newValue) => {
  setValue(newValue);
};
const selectUser = async e =>{
  try{
const id  = e.target.value
await app.get(`/hmo/insurance/${id}/1/2`).then(res=>{
  setOneUser(res.data)
}).catch(err=>{
  
})
  }
  catch(err){

  }
}
  const handleView = async()=>{
	//await app.get(`/payment/summary/hmo/${inputs.sdate}/${inputs.edate}/${inputs.user}/${inputs.hmo}/hmo/`)
  await app.get(`/getSelect/${inputs.user}/${inputs.hmo}/${inputs.sdate}/${inputs.edate}`).then(res=>{
		  setData(res.data)
		}).catch(err=>{
	  
		})	
	   await app.get(`/insurance/${inputs.user}`).then(resp=>{
     setinsurance(resp.data.description)
     }).catch(errs=>{

     })
     await app.get(`/lookup/hmo/${inputs.hmo}`).then(resx=>{
      setHmo(resx.data.name)
     }).catch(errx=>{
      
     })
  }
  const print =()=>{
    try {const printContents = document.getElementById('printableDiv').innerHTML
     const originalContents = document.body.innerHTML;
     document.body.innerHTML = printContents;
     window.print();
     document.body.innerHTML = originalContents}
     catch(err){
       return null
     }
   }

    return (
      <Box sx={{ width: '100%' }}>
      <div style={{textAlign: 'right'}}></div>
   <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
     <Tabs value={value} onChange={handleChanges} aria-label="basic tabs example">
       <Tab label="Drugs and additional Items" {...a11yProps(0)} />
       <Tab label="Investigation" {...a11yProps(1)} />
       <Tab label="Services" {...a11yProps(2)} />
       <Tab label="Tests" {...a11yProps(3)} />
     </Tabs>
   </Box>
   <CustomTabPanel value={value} index={0}>
        <CRow >
           <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>INSURANCE TRANSACTIONS</strong>
          </CCardHeader>
          <CCardBody>

            <DocsExample href="refund/add" add="Transaction" showAdd={canAdd}></DocsExample>
            <CTable>
              <CTableRow>
                              <CTableDataCell colSpan={5}>
                                <span style={{backgroundColor: 'red', color: 'white'}}>Error page, please disregard the data displayed here, don't use it</span>
                              </CTableDataCell>
                            </CTableRow>
            <CTableRow xs={12}>
				<CTableDataCell>Insurance
					<CFormSelect name='user' onChange={e =>{
            handleChange(e)
             selectUser(e)
            }
              }>
				
					<option value={0}>--select--</option>
					{
	
					user.length === 0? '':	user.map((items, index)=>(
							<option key={items.id} value={items.id}>{items.name}</option>
							)
						)
					}
					</CFormSelect></CTableDataCell>
					<CTableDataCell>
						Hmo
						<CFormSelect name='hmo'onChange={  handleChange}>
						<option value={'null'}>--select--</option>
            {
              oneUser.map((item)=>{
                return(<option value={item.id}>{item.hmo_num + '_'+ item.name}</option>)
              })
            }
							
						</CFormSelect>
					</CTableDataCell>
          <CTableDataCell>Start Date:<CFormInput type='date' value={inputs.sdate} name='sdate' onChange={handleChange} /></CTableDataCell>
          <CTableDataCell>End Date:<CFormInput type='date' name='edate' value={inputs.edate} onChange={handleChange} /></CTableDataCell>
          <CTableDataCell><br /><CButton onClick={handleView}>View</CButton></CTableDataCell>
        </CTableRow>
            </CTable>
           { data.length===0? 'No record found!':
            <>
            <div id='printableDiv'>
             <p style={{textAlign:'center'}}><b>
          <img src={DefaultLogo} height={50} /><br/>
         {info.name}<br/>
         {info.address}<br/> 
         {info.email + ' / ' + info.phone}
          </b>
          </p>
       <CTable striped style={{fontSize:'12px'}} align="middle" responsive >
	 
       <CTableHead>
		 <CTableRow>
    
	  <CTableDataCell colSpan={2}>Insurance:<b> {insurance}</b></CTableDataCell>
    <CTableDataCell colSpan={2}>Hmo:<b> {hmo}</b></CTableDataCell>
      <CTableDataCell colSpan={2}>Start Date:<b> {inputs.sdate}</b></CTableDataCell>
      <CTableDataCell colSpan={2}>End Date:<b>{ inputs.edate}</b></CTableDataCell>
      
     </CTableRow>
       <CTableRow >
	  
        <CTableHeaderCell>VALUE_DATE</CTableHeaderCell>
       <CTableHeaderCell>PATIENT NAME</CTableHeaderCell>
    <CTableHeaderCell>DRUG</CTableHeaderCell>
		<CTableHeaderCell>SELLING_PRICE</CTableHeaderCell>
    <CTableHeaderCell>PRICE</CTableHeaderCell>
    <CTableHeaderCell>AMT_TO_CONSUMED</CTableHeaderCell>
       <CTableHeaderCell>QTY</CTableHeaderCell>
	   <CTableHeaderCell>AMT_TO_PAID</CTableHeaderCell>
	  
         
	   </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading={loading} /> 
       {
      
         data.length===0? '': data.map((item, index)=>{
              bal = bal + parseFloat( item.price)
          
		 return (
            <CTableRow key={index}>
            <CTableDataCell>{moment(item.updatedAt).format('MMM Do YYYY, h:mm:ss a')}</CTableDataCell>

        <CTableDataCell>{item.hospital_id + ' ' + item.firstname + ' ' + item.lastname}</CTableDataCell>
     <CTableDataCell>{item.name}</CTableDataCell>
     <CTableDataCell> {formatCurreny.format(item.selling_price)}</CTableDataCell>
     <CTableDataCell> {formatCurreny.format(item.total_price)}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.cost)}</CTableDataCell>
        <CTableDataCell>{item.quantity_to_dispense}</CTableDataCell>
        <CTableDataCell><b>{formatCurreny.format(item.price)} </b></CTableDataCell>
       
       
       </CTableRow>
            )
		 })
        }
        <CTableRow>
		<CTableDataCell>G/Total</CTableDataCell>
	
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
		<CTableDataCell></CTableDataCell>
    <CTableDataCell></CTableDataCell>
    <CTableDataCell></CTableDataCell>
    <CTableDataCell></CTableDataCell>
		<CTableDataCell><b>{formatCurreny.format(bal)}</b></CTableDataCell>
  
   
     </CTableRow> 
      </CTableBody>
       </CTable>
      
</div>
 <Link onClick={print}>Print</Link>
 </>

      }  
      </CCardBody>
      </CCard>
      </CCol>
      </CRow>
      </CRow>
      </CustomTabPanel>
      </Box>
        
        
       
       
    )
}

export default ViewInsurance;