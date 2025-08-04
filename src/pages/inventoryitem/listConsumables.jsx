import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { per_page, startIndex } from '../../helpers/paging_indexes';
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import { formatCurreny } from '../../components/formatCurrency';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Pagination, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import { BsClockHistory } from 'react-icons/bs';

const ListConsumables =  (props) =>{
    const [drug, setDrug] = useState([]);
    const [data, setData] = useState([]);
    const [inv, setInv] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
     const [page, setPage] = useState(1)
     const [lookups, setLookups] = useState([])
     const [filter, serFilter] = useState('Consumable')
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })


const handleChange = (e, value) =>{
    setPage(value);
}

const handleChanges = async e =>{
    try{
    serFilter(document.getElementById('ids').value)
    }
       catch(err){
       
       }
}
    useEffect(()=>{

        if(!(permissions.indexOf("VIEW_INVITEM") > -1)){
            navigate('/')
        }
        
        const load = e =>{
            if(permissions.indexOf("ADD_INVITEM") > -1){
              setcanAdd(true) 
            }
            
            }
            load()
        const measurement = async e =>{
            try{
             await app.get(`/inventory-item/${page}/${per_page}/${filter}/${props.state}`).then(res=>{
              setDrug(res.data.res)
              setData(res.data)
        
            })
            }
            catch(err){
            
            }
        }
   const listInventory = async e =>{
        try{
         await app.get(`/inventory/`).then(res=>{
                     setInv(res.data)
                      }).catch(err=>{
                     showToastMessage('Error occured ...', 'error')
                 })
        }catch(err){

        }
    }
        listInventory();
        measurement();
    }, [ navigate, page, filter])
   

    return (
        
        <CRow >
        <CCol xs={12} xl={12}>
            <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:'20px'}} ><b>Stock List (Consumable)</b></CCardHeader>
        <CCardBody>

    
                
               <CCol xl={12}>
                <input type="text" id="ids" placeholder='Search' onChange={handleChanges}  style={{width: '100%', height:'40px', borderRadius:10}} />
                </CCol>

          <DocsExample  add="CONSUMABLES">
          <CTable striped style={{fontSize:'12px', overflow:'auto'}} >
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Inventory</CTableHeaderCell>
                <CTableHeaderCell >Drug___Name</CTableHeaderCell>
                <CTableHeaderCell>Drug_Form</CTableHeaderCell>
                <CTableHeaderCell>Drug_Type</CTableHeaderCell>
                <CTableHeaderCell>Qty_Consumed</CTableHeaderCell>
                <CTableHeaderCell>Qty_Received</CTableHeaderCell>
                <CTableHeaderCell>Qty_Remaining</CTableHeaderCell>
                <CTableHeaderCell>Acquired_Price</CTableHeaderCell>
                <CTableHeaderCell>Selling_Price</CTableHeaderCell>
                <CTableHeaderCell>Dosage_Form</CTableHeaderCell>
               
                <CTableHeaderCell>Received_Date</CTableHeaderCell>
                <CTableHeaderCell>Drug_group</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
                <CTableHeaderCell>AddedBy</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
                <CTableHeaderCell></CTableHeaderCell>
                <CTableHeaderCell></CTableHeaderCell>
            </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
     
{
 drug.length === 0? '':drug.map((item)=>{
    return(
        <CTableRow>
        <CTableDataCell>{item?.inventory?.name}</CTableDataCell>
        <CTableDataCell >{item?.drug?.name}</CTableDataCell>
        <CTableDataCell>{item?.drug_form}</CTableDataCell>
        <CTableDataCell>{item?.drug_type}</CTableDataCell>
       <CTableDataCell>{item?.quantity_consumed}</CTableDataCell>
        <CTableDataCell>{item?.quantity_received}</CTableDataCell>
        <CTableDataCell > {item?.quantity_remaining === 0? <Chip label={item?.quantity_remaining} size='small' color='warning' />:
            <Chip label={item?.quantity_remaining} size='small' color='primary'/>}
            </CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item?.acquired_price)}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item?.selling_price)}</CTableDataCell>
        <CTableDataCell>{item?.dosage_form?.name}</CTableDataCell>
        
        <CTableDataCell>{moment(item?.date_received).format('ll')}</CTableDataCell>
       <CTableDataCell>{item?.drug_group}</CTableDataCell>
        <CTableDataCell>{item?.status}</CTableDataCell>
        <CTableDataCell>{item?.user?.surname}</CTableDataCell>
        <CTableDataCell>{moment(item?.createdAt).format('ll')}</CTableDataCell>
        <CTableDataCell><Link title='Drug history' to={'/DrugHistory/'}state={item.id}><BsClockHistory  /></Link></CTableDataCell>
        <CTableDataCell> 
                     {(permissions.indexOf("DELETE_INVITEM") > -1) ?
                     <Link to={'/delete'}  state={item?.id +'&/invitem/&/invitem/update/'} style={{color:'red'}} title='delete '><DeleteIcon /></Link>:''}
                     </CTableDataCell>
        </CTableRow>
    )
})
}

                   </CTableBody>
          </CTable>
          <p>
                <br />
                <Stack spacing={2}>
               <Pagination count={data.totalPages} page={page} onChange={handleChange} variant="outlined" shape="rounded"  color="secondary" />
             </Stack>
                </p>
          </DocsExample>
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
    </CRow>
   
    )
}
export default ListConsumables

