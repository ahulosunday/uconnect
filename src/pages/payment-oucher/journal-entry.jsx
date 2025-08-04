import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import app from '../../helpers/axiosConfig'
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from "../../components/toast";
import {Alert, Button, IconButton, Stack } from "@mui/material";
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CInputGroup, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from "../../components/validateForm";
import DefaultLogo from '../../img/logo2.png'
import moment from "moment";
import { formatCurreny } from '../../components/formatCurrency';
import DeleteIcon from "../../components/deleteIcon";
import CustomizedTreeViewDialogEVoucher1 from "../chart_of_account/getChart1";
import formatDate from "../../components/formatDate";
import { random } from "nanoid";

const Gl_entry = () =>{
    const navigate = useNavigate()
    const location = useLocation()?.state
    const {currentUser, permissions } = useContext(AuthContext);
    const [loading, setLoading] = useState(false)
    const [err, setError ] = useState('')
    const [bank, setBank] = useState([])
    const [detail, setDetail] = useState([])
    const [inputs, setInputs] = useState('')
    const [counter, setcounter] = useState(0)
    const [prdObj, setPrdObj] = useState([])
    const [rands, setRand] = useState((Math.random() * 1000).toFixed(0))
  
   
    const handleAdd = async a =>{
        try{
            detail['descr'] = document.getElementById('narration').value + '[ '+ document.getElementById('acc_number').value + ' ]' + ': Ref: ' + document.getElementById('voucherno').value
            detail['d_entry'] = document.getElementById('vdate').value
            detail['amt'] = document.getElementById('amount').value 
            detail['acc_id'] = document.getElementById('account_id').value
            detail['t_type'] = document.getElementById('type').value
            detail['entity_id'] = currentUser.id
            if(detail.account_id === ''){
                showToastMessage('select account ...', 'error')
                return
            }
            else{
            setPrdObj(tasks => [...tasks, { ...detail }])
           
            }
        }
        catch(err){
    
        }
     }
 useEffect(()=>{

 }, [location, prdObj])


const handleSubmit = async e =>{
    try{
       
        if(prdObj.account_id === '' || prdObj.account_id === 0){
            showToastMessage('Error occured, account not selected ...', 'error')
        }
        else{
            let amt1 = 0
            let amt2 = 0
            prdObj.forEach((item)=>{
                if(item.t_type === 'CREDIT'){
                    amt1 = amt1 + parseFloat(item.amt)
                }
                if(item.t_type === 'DEBIT'){
                    amt2 = amt2 + parseFloat(item.amt)
                }

            })
            if( amt1 === amt2){
    await app.post('/journal/add/journalpv/entry/1/2', prdObj)
    .then(res=>{
        console.log(res.data)
        showToastMessage(res.statusText, 'success')
        navigate('/print/PV/1/j/1', {state:{id: res.data}})

    })
    .catch(errs=>{
      showToastMessage(errs, 'error')
    })
}
else{
    showToastMessage('Invalid ...', 'error')
}}
    }
    catch(err){
    }
}
const deleteit = (remove) =>{
    try{
        var found = false;
var i;
for(i = 0; i < prdObj.length; ++i) {
    if((i === remove)) {
        found = true;
        break;
    }
}

if(found) {
    // Found remove in prdObj, remove it
    prdObj.splice(i, 1);
    setcounter(remove)
    showToastMessage('One record removed ...', 'info')
}
    }
    catch(err){
        
    }
    }

    return(
    
        <CRow >
        <CCol xs={12} style={{fontSize:'12px'}}>
                <CCard className="mb-12" >
               
                  <CCardBody>
                    
                    <DocsExample add="JOURNAL ENTRY"> 
                
               
                 <CRow>
                    <CCol xs={6}>
                        Value Date
                    <CFormInput type="date" name="vdate" id="vdate" value={formatDate(new Date())} />
                    </CCol>
                <CCol xs={6}>
                       GL No#
                    <CFormInput type="text" name="voucherno" id="voucherno" value={'JV/' + currentUser.id + '/' + moment(new Date()).format("YYYY")+'/'+ rands} />
                    </CCol>
                </CRow>
                 <CRow>
            
                 <CCol xs={12}>
                Description
                <CFormTextarea type="text" name="narration" id="narration"  ></CFormTextarea>
                 </CCol>
                 </CRow>
                 <CRow>
                <CCol xs={6}>
                GL Account
                <CFormInput type="hidden" name="account_id" id="account_id" value={location?.ids} />
                <CInputGroup className="mb-3">
                        <CustomizedTreeViewDialogEVoucher1 url={'/gl-entry/add'}  />
                        <CFormInput type="text" value={location?.names} id="acc_number" readOnly   placeholder="account" />
                    </CInputGroup>
                   
                </CCol>
                <CCol xs={3}>
                Type
                <CFormSelect  name="type" id="type" >
                    <option value={0}>--select--</option>
<option value={'CREDIT'}>CREDIT</option>
<option value={'DEBIT'}>DEBIT</option>
                    </CFormSelect>
                </CCol>
                <CCol xs={3}>
                Amount
                <CFormInput type="number" name="amount" id="amount"/>
                      
                    </CCol>
               
                </CRow>
                <br />
                  <button className="btn btn-info" onClick={handleAdd}>AddLine</button>
              <CRow>
              <DocsExample add="LISTS"> 
                   <CCard className="mb-12" >
                    <CCardBody>
                   <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
                  <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell>Account</CTableHeaderCell>
                        <CTableHeaderCell>VDate</CTableHeaderCell>
                        <CTableHeaderCell>Description</CTableHeaderCell>
                        <CTableHeaderCell>Amount</CTableHeaderCell>
                        <CTableHeaderCell>Type</CTableHeaderCell>
                        <CTableHeaderCell></CTableHeaderCell>
                    </CTableRow>
                   </CTableHead>
                   <CTableBody>
                    {
                       prdObj.length === 0? '': prdObj.map((item, index)=>{
                        return(
                            <CTableRow>
                            <CTableDataCell>{item.acc_id}</CTableDataCell>
                            <CTableDataCell>{item.d_entry}</CTableDataCell>
                            <CTableDataCell>{item.descr}</CTableDataCell>
                            <CTableDataCell>{formatCurreny.format(item.amt)}</CTableDataCell>
                            <CTableDataCell>{item.t_type}</CTableDataCell>
                            <CTableDataCell> 
                            <IconButton aria-label="delete" >
 <Link onClick={()=>deleteit(index)}><DeleteIcon  /></Link> 
</IconButton> </CTableDataCell>
                        </CTableRow>
                        )
                       })
                    }
                   </CTableBody>
                   </CTable>
                   </CCardBody>
                   </CCard>
          
              </DocsExample>
              <CCol xs={12}>
              <br />
              <LoadingButton
          color="primary"
          onClick={handleSubmit}
          variant="contained"
           endIcon={<SendIcon />}
          loadingPosition="end"
        >
          <span>SUBMIT</span>
        </LoadingButton>
                
              </CCol>
              </CRow>      
                   <CRow><CCol>{err}</CCol></CRow>
                 
         </DocsExample>
         </CCardBody>
         </CCard>
         </CCol>
         </CRow>
    )
}
export default Gl_entry;