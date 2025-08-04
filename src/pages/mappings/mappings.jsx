import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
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

import MappedInvestigation from './mappings-investigation';

import MappedService from './mappings-service';

import MappedTest from './mappings-test';

import DisplayRemove from './remove';
import moment from 'moment';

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
const ListMappings = ()=>{
  const [mappings, setMappings] = useState([]);
  const [page, setPage] = React.useState(1);
  const [data, setData] = useState([]);
  const [arrData, setArrData] = useState([])
  const [checked, setChecked] = useState([])
const {currentUser, permissions } = useContext(AuthContext);
const navigate = useNavigate()
const [loading, setLoading] = useState(false)
const [values, setValues] = useState(0)

const handleChanges = (event, newValue) =>{
  setValues(newValue);
};

useEffect(()=>{
  const loadItem = async e =>{
    try{ 
      setLoading(true)
          await app.get(`/mapping/${'Drug'}/${'drug'}/${startIndex}/${per_page}`)
          .then(res=>{
           setMappings(res.data.res)
           setData(res.data)
           setLoading(false)
          })
          .catch(err=>{
           showToastMessage('Unable to load data, reasons:'+err, 'error')
          })
          
       }catch(err){
            showToastMessage('Unable to load data, reason:'+ err, 'error')
           }
           
       }
       loadItem();
}, [])

const handleChange = async (e, value) => {
  setPage(value);
  await app.get(`/mapping/${'Drug'}/${'drug'}/${page}/${per_page}`)
     .then(res=>{
      setMappings(res.data.res)
      setData(res.data)

     })
     .catch(err=>{
      showToastMessage('Unable to load data, reason:'+err, 'error')
     })
  };
  //--------------------------------------
  const [search, setSearch] = React.useState('');
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
const datas = {
  nodes: mappings.filter((item) =>
    item.drug.name.toLowerCase().includes(search.toLowerCase())
  ),
};
//-----------------------------------------
const handleCheckAllChange = (e) => {
  setChecked( e.target.checked ? datas.nodes.map((c) => c.id) : []);
};
const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
};

//--------------------------------------------

	return(
<CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>MAPPED ITEMS</strong>
          </CCardHeader>
          <CCardBody>
            <p className="text-medium-emphasis small">
            Click on each tab to view the list of Account Mapped to Activities.
            </p>
       
            <DocsExample href={'drug/add/' + arrData} add="Mappings List">
              <Box sx={{width: '100%'}}>
              <Box sx={{borderBottom:1, borderColor: 'divider'}}>
                <Tabs value={values} onChange={handleChanges} aria-label='basic tabs example'>
                <Tab label='Drugs' {...allayProps(0)} />
                <Tab label='Investigation' {...allayProps(1)} />
                <Tab label='Services' {...allayProps(2)} />
                <Tab label='Tests' {...allayProps(3)} />
               
                </Tabs>
</Box>
<CustomTabPanel value={values} index={0}>
  <h2>DRUGS</h2> <DisplayRemove title={'Drug(s)'} arr = {checked.join(',')} tablename={'Drug'}/>
<CInputGroup>
        <CInputGroupText> Search</CInputGroupText>
        <input id="search" placeholder='Search by drug name' className='form-control' type="text" onChange={handleSearch} />
      </CInputGroup>
      <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
       <CTableHead>
       <CTableRow> 
       <CTableHeaderCell><input type='checkbox' id="selectAll"
                checked={checked.length === datas.nodes.length}
                onChange={handleCheckAllChange} /></CTableHeaderCell>
       <CTableHeaderCell>Code</CTableHeaderCell>
       <CTableHeaderCell>Name</CTableHeaderCell>
     <CTableHeaderCell>AccountCode</CTableHeaderCell>
     <CTableHeaderCell>AccountName</CTableHeaderCell>
       <CTableHeaderCell>Created_date</CTableHeaderCell>
       <CTableHeaderCell>Last_updated</CTableHeaderCell>
       <CTableHeaderCell>UpdatedBy</CTableHeaderCell>
       </CTableRow>
       </CTableHead>
       <CTableBody>
       <Loadings loading = { loading} />
       {
        
            (datas.nodes.length ===0?'':datas.nodes.map((item)=>(
            <CTableRow key={item.id}>
               <CTableDataCell><input type="checkbox" id={item.id}
                checked={checked.includes(item.id)}
                  onChange={(e) => handlelevelChange(e, item)}  
                  value={item.id}
                  name="ck"/></CTableDataCell>
            <CTableDataCell>{item.drug.code}</CTableDataCell>
       <CTableDataCell>{item.drug.name}</CTableDataCell>
       <CTableDataCell>{item.chart_of_account.accountCode}</CTableDataCell>
       <CTableHeaderCell>{item.chart_of_account.name}</CTableHeaderCell>
     
       <CTableDataCell>{moment(item.createdAt).format('MMMM Do YYYY')}</CTableDataCell>
       <CTableDataCell>{moment(item.updatedAt).format('MMMM Do YYYY')}</CTableDataCell> 
        <CTableHeaderCell>{item.user.surname}</CTableHeaderCell>
             </CTableRow>
            ))
            )
        }

      </CTableBody>
       </CTable>
       
       <Stack spacing={2}>
      <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" />
      
    </Stack>
</CustomTabPanel>

<CustomTabPanel value={values} index={1}>
<MappedInvestigation />
</CustomTabPanel>

<CustomTabPanel value={values} index={2}>
<MappedService />
</CustomTabPanel>

<CustomTabPanel value={values} index={3}>
 <MappedTest />
</CustomTabPanel>

</Box>
     
  </DocsExample>
  </CCardBody>
  </CCard>
  </CCol>
  </CRow>
  )
}
export default ListMappings