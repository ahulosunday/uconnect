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

const DrugHistory =  () =>{
    const [measure, setMeasure] = useState([]);
    const [data, setData] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
     const [page, setPage] = useState(1)
     const [lookups, setLookups] = useState([])
     const [filter, serFilter] = useState('Drug')
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })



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
             await app.get(`/history/List/${state}/`).then(res=>{
              setMeasure(res.data)
        
            })
            }
            catch(err){
                showToastMessage(err, 'error')
            
            }
        }

        measurement()
    }, [ navigate, page])

    return (
        <CRow >
        <CCol xs={12} xl={12}>
            <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:'20px'}} ><b>Drug Consumption History</b></CCardHeader>
        <CCardBody>
          <DocsExample  add="Inventory History List">
          <CTable striped style={{fontSize:'12px', overflow:'auto'}} >
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Inventory</CTableHeaderCell>
                <CTableHeaderCell>Drug</CTableHeaderCell>
                <CTableHeaderCell>Drug_Form</CTableHeaderCell>
                <CTableHeaderCell>Drug_Type</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Consumed</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Received</CTableHeaderCell>
                <CTableHeaderCell>Quantity_Remaining</CTableHeaderCell>
                <CTableHeaderCell>Acquired_Price</CTableHeaderCell>
                <CTableHeaderCell>Selling_Price</CTableHeaderCell>
                <CTableHeaderCell>Dosage_Form</CTableHeaderCell>
               
                <CTableHeaderCell>Received_Date</CTableHeaderCell>
                <CTableHeaderCell>Drug_group</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
                <CTableHeaderCell>AddedBy</CTableHeaderCell>
               
                <CTableHeaderCell>Acquired_Total</CTableHeaderCell>
                <CTableHeaderCell>Selling_Total</CTableHeaderCell>
                 <CTableHeaderCell>Created_Date</CTableHeaderCell>
            </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
     
{
 measure.length === 0? '':measure.map((item)=>{
  /*  if()
    sumTotal = sumTotal + selling_total
*/
    return(
        <CTableRow>
        <CTableDataCell>{item?.inventory?.name}</CTableDataCell>
        <CTableDataCell>{item?.drug?.name}</CTableDataCell>
        <CTableDataCell>{item?.drug_form}</CTableDataCell>
        <CTableDataCell>{item?.drug_type}</CTableDataCell>
       <CTableDataCell>{item?.quantity_consumed}</CTableDataCell>
        <CTableDataCell>{item?.quantity_received}</CTableDataCell>
        <CTableDataCell>{item?.quantity_remaining}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item?.acquired_price)}</CTableDataCell>
        <CTableDataCell>{formatCurreny.format(item?.selling_price)}</CTableDataCell>
        <CTableDataCell>{item?.dosage_form?.name}</CTableDataCell>
        
        <CTableDataCell>{moment(item?.date_received).format('ll')}</CTableDataCell>
       <CTableDataCell>{item?.drug_group}</CTableDataCell>
        <CTableDataCell>{item?.status}</CTableDataCell>
        <CTableDataCell>{item?.user?.surname}</CTableDataCell>
        
        <CTableDataCell>{formatCurreny.format(item.acquired_price * item.quantity_received)}</CTableDataCell>
        <CTableDataCell> 
                     {formatCurreny.format(item.quantity_received * item.selling_price)}
                     </CTableDataCell>
                     <CTableDataCell>{moment(item?.createdAt).format('ll')}</CTableDataCell>
        </CTableRow>
    )
})
}

                   </CTableBody>
          </CTable>
         
          </DocsExample>
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
    </CRow>
    )
}
export default DrugHistory

