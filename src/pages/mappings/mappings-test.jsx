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
import DisplayRemove from './remove';
import moment from 'moment';

const MappedTest = ()=>{
	const [mappings, setMappings] = useState([]);
	const [page, setPage] = React.useState(1);
	const [data, setData] = useState([]);
	const [arrData, setArrData] = useState([])
	const [checked, setChecked] = useState([])
  const {currentUser, permissions } = useContext(AuthContext);
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
 
  useEffect(()=>{
	const loadItem = async e =>{
	  try{ 
		setLoading(true)
			await app.get(`/mapping/${'Test'}/${'test'}/${startIndex}/${per_page}`)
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
  setPage(value)
	await app.get(`/mapping/${'Test'}/${'test'}/${page}/${per_page}`)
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
	  item.test.name.toLowerCase().includes(search.toLowerCase())
	),
  };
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
<h2>TESTS</h2>
<DisplayRemove title={'Test(s)'} arr = {checked.join(',')} tablename={'Test'}/>
  <CInputGroup>
		  <CInputGroupText> Search</CInputGroupText>
		  <input id="search" placeholder='Search by Test name' className='form-control' type="text" onChange={handleSearch} />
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
			  <CTableDataCell>{item.test.code}</CTableDataCell>
		 <CTableDataCell>{item.test.name}</CTableDataCell>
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
		<CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
	  </Stack>
	</CCol>
	</CRow>
	)
  }
  export default MappedTest