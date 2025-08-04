import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { per_page, startIndex } from '../../helpers/paging_indexes';
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import { formatCurreny } from '../../components/formatCurrency';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Pagination, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Consumalespharmacy_store_List from './listConsumables';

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
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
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


const pharmacy_store_List=  () =>{
    const [measure, setMeasure] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [data, setData] = useState([])
    const [dataValue, setDataValue] = useState([])
    const [filter, setFilter] = useState('Drug')
    const [page, setPage] = React.useState(1);
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
    const handleChange = (e, value) =>{
        setPage(value);
    }
    const [value, setValue] = React.useState(0);
    
      const handleChanged = (event, newValue) => {
        setValue(newValue);
      };
    useEffect(()=>{
        
        if(!(permissions.indexOf("VIEW_PHAR_STORE") > -1)){
            navigate('/')
        }
        
        const load = async e =>{
            if(permissions.indexOf("ADD_PHAR_STORE") > -1){
              setcanAdd(true) 
            }
            /*
            try{
             await app.get(`/inv/lookup/pharmacy/`).then(res=>{
              setDataValue(res.data)
             })
            }catch(err){

            }
            */
            }
            load()

        const measurement = async e =>{
            try{
            await app.get(`/pharmacy_store_item/${page}/${per_page}/${filter}/${'Drug'}`).then(res=>{
             setMeasure(res.data.res)
             setData(res.data)

            })
            }
            catch(err){
            
            }
        }

        measurement()
    }, [ navigate, page, filter])

    const handleChanges = async (e) => {
      setFilter(e.target.value)
    }

    return (
        <CRow >
           <CCol xs={12} xl={12}>
            <CCard>

        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:'20px'}} ><b>PHARMACY STORE</b></CCardHeader>
       
        <CCardBody>
            <CRow>
                <CCol xl={12}> <Typography>
                    {(permissions.indexOf("MAKE_REQUEST") > -1) &&
                 <Link to={'/request/'} state={state}><Chip size='small' color='secondary' label='Request'></Chip></Link>
                    }
                     {(permissions.indexOf("MAKE_RETURN") > -1) &&
                 <Link to={'/return/'} state={state}><Chip size='small' color='warning' label='Return Item'></Chip></Link>
                     }
                 </Typography></CCol>
            </CRow>
             <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChanged} aria-label="basic tabs example">
          <Tab label="DRUGS" {...a11yProps(0)} />
          <Tab label="CONSUMABLES" {...a11yProps(1)} />
         
        </Tabs>
      </Box>
<CustomTabPanel value={value} index={0}>
          <DocsExample href={'pharmacy/add/1/Cash'} add="DRUGS" showAdd={canAdd}>
           <CCol xl={3} style={{margin:'5px'}}>
                        <input type="text" id="ids" name='ids' placeholder='Search' onKeyDown={handleChanges}  style={{width: '100%', height:'40px', borderRadius:10}} />
                       

                        
                        </CCol>
          <CTable striped style={{fontSize:'12px'}}>
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Received_From Inventory</CTableHeaderCell>
                <CTableHeaderCell>Drug_Name</CTableHeaderCell>
                <CTableHeaderCell>Drug_Form</CTableHeaderCell>
                <CTableHeaderCell>Drug_Type</CTableHeaderCell>
                <CTableHeaderCell>Quantity</CTableHeaderCell>
                <CTableHeaderCell>UPrice</CTableHeaderCell>
                <CTableHeaderCell>Selling_Price</CTableHeaderCell>
                <CTableHeaderCell>Dosage_Form</CTableHeaderCell>
                <CTableHeaderCell>Measurement</CTableHeaderCell>
                <CTableHeaderCell>Received_Date</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
                <CTableHeaderCell>Added_By</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
<CTableHeaderCell></CTableHeaderCell>
            </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
     
{
 measure.length === 0? '':measure.map((item)=>{
    return(
        <CTableRow>
        <CTableDataCell>{item.inventory.name}</CTableDataCell>
        <CTableDataCell>{item.drug.name}</CTableDataCell>
        <CTableDataCell>{item.drug_form}</CTableDataCell>
        <CTableDataCell>{item.drug_type}</CTableDataCell>
        <CTableDataCell>{item.quantity_remaining}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.unit_price)}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item.selling_price)}</CTableDataCell>
        <CTableDataCell>{item.dosage_form.name}</CTableDataCell>
        <CTableDataCell>{item.measurement.name}</CTableDataCell>
        <CTableDataCell>{moment(item.date_received).format('ll')}</CTableDataCell>
        <CTableDataCell>{item.status}</CTableDataCell>
        <CTableDataCell>{item.user.surname}</CTableDataCell>
        <CTableDataCell>{moment(item.createdAt).format('ll')}</CTableDataCell>
        <CTableDataCell>         </CTableDataCell>
        </CTableRow>
    )
})
}

                   </CTableBody>
          </CTable>
          <Stack spacing={2}>
                <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" /><p>Total Count: {data.totalItems}</p>
              </Stack>
          </DocsExample>
       </CustomTabPanel>
       <CustomTabPanel value={value} index={1}>
<Consumalespharmacy_store_List type={'Consumable'} />
      </CustomTabPanel>
      
    </Box> 
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
    </CRow>
    )
}
export default pharmacy_store_List

