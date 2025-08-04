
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
import CustomizedTreeViewDialogEVoucher from "../chart_of_account/chartEVoucher";
import CustomizedTreeViewDialogEVoucher1 from "../chart_of_account/getChart1";
import formatDate from "../../components/formatDate";

const payment_Voucher = () =>{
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
    const [data, setData] = useState({
        vdate: formatDate(new Date()),
    batchno: currentUser.id + ''+ new Date().getTime(),
    narration:'',
    payee: '',
    bulldate: formatDate(new Date()),
    voucherno: '',
    checkno: '',
    tdate: moment(new Date()).format('YYYY-MM-DD'),
    editedby: currentUser.id,
    approvedby: currentUser.id,
    approveddate: formatDate(new Date()),
    approved:0,
    vouchertype: '',
    account_id: '',
    amount: 0
    });
   
    const handleAdd = async a =>{
        try{
            detail['acc_number'] = document.getElementById('acc_number').value
            detail['acc_code'] = document.getElementById('acc_code').value
            detail['line_narration'] = document.getElementById('line_narration').value
            detail['tdate'] = document.getElementById('tdate').value
            detail['amount'] = document.getElementById('amount').value 
            if(detail.acc_number === ''){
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

    const loadChart = async e =>{
        await app.get('/chart/of/account/getChartofaccount/lookup/0')
        .then(res =>{
         setBank(res.data);
        })
        .catch(err=>{

        })

    }
    loadChart()
 }, [location])


 const handleChange = async e =>{
	setData(prev =>({ ...prev, [e.target.name] : e.target.value}))
	}
const handleSubmit = async e =>{
    try{
        data['account_id'] = document.getElementById('account_id').value
        if(data.account_id === '' || data.account_id === 0){
            showToastMessage('Error occured, account not selected ...', 'error')
        }
        else{
    await app.post('/pv-header/add',{header: data, pvdetail: prdObj})
    .then(res=>{
        if(res.data.errs === 'error'){
            showToastMessage(res.data.header, res.data.errs)
        }
        else{
        showToastMessage(res.data.header, res.data.errs)
        navigate('/print/PV/1/0', {state:{id: res.data.ids}})
        }

    })
    .catch(errs=>{
      showToastMessage(errs, 'error')
    })
}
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
                    
                    <DocsExample add="eVoucher Header"> 
                
               
                 <CRow>
                    <CCol xs={6}>
                        Value Date
                    <CFormInput type="date" name="vdate" value={data.vdate} onChange={handleChange}/>
                    </CCol>
                    <CCol xs={6}>
                        Bill Date
                        <CFormInput name="bulldate" type="date" value={data.bulldate} onChange={handleChange}/>
                        </CCol>
                </CRow>
                <CRow>
                <CCol xs={6}>
                       Voucher No#
                    <CFormInput type="text" name="voucherno" value={data.voucherno} onChange={handleChange} />
                    </CCol>
                    <CCol xs={6}>
                        Check No#
                        <CFormInput name="checkno" type="text" value={data.checkno} onChange={handleChange}/>
                        </CCol>
                </CRow>
                 <CRow>
                 <CCol xs={12}>
                 Receiver Name:
               <CFormInput type="text" name="payee"  value={data.payee} onChange={handleChange} />
                 </CCol>
                 <CCol xs={12}>
                Narration
                <CFormTextarea type="text" name="narration" value={data.narration}  onChange={handleChange}></CFormTextarea>
                 </CCol>
                 </CRow>
                 <CRow>
                <CCol xs={12}>
                Cashbook Account [ <b>CREDIT SECTION </b>]
                <CFormInput type="hidden" name="account_id" id="account_id" value={location?.ids} />
                <CInputGroup className="mb-3">
                        <CustomizedTreeViewDialogEVoucher1 url={'/payment-oucher'}  />
                        <CFormInput type="text" value={location?.names} readOnly  placeholder="account" />
                    </CInputGroup>
                   
                </CCol>
                </CRow>
                <CRow>
                <CCol xs={6}>
                Voucher Type
                <CFormSelect  name="vouchertype" onChange={handleChange}>
                    <option value={0}>--select--</option>
<option value={'Imprest'}>Imprest</option>
                    </CFormSelect>
                </CCol>
                <CCol xs={6}>
                Amount
                <CFormInput type="number" name="amount" value={data.amount} onChange={handleChange}/>
                      
                    </CCol>
               
                </CRow>
           
              <CRow>
              <DocsExample add="EXPENSE HEADS [ DEBIT SECTION]"> 
              
                   <CRow>
                    <CCol xs={12} xl={4}>
                        Expense Account
                    <CInputGroup className="mb-3">
                        <CustomizedTreeViewDialogEVoucher url={'/payment-oucher'}  />
                    
                    <CFormInput type="text" value={location?.name} readOnly  placeholder="account" name="acc_number" id='acc_number'/>
                    </CInputGroup>
                    <CFormInput type="hidden" value={location?.id}  name="acc_code" id="acc_code"/></CCol>
                    <CCol xs={12} xl={4} >Line narration<CFormTextarea cols={200}  placeholder="Line narration"  name="line_narration" id="line_narration"></CFormTextarea></CCol>
                    <CCol xs={12}xl={2} >Trans. Date<CFormInput type="date"  placeholder="Trans date" defaultValue={formatDate(new Date())} name="tdate" id="tdate"/></CCol>
                    <CCol xs={12} xl={2} >Trans. Amount<CFormInput type="number"  placeholder="Amount" name="amount" id="amount"/></CCol>
                   </CRow>
                 
                  <button className="btn btn-info" onClick={handleAdd}>Add DetailLine</button>
                  <br /><br /><CCard className="mb-12" >
                    <CCardBody>
                   <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
                  <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell>Account</CTableHeaderCell>
                        <CTableHeaderCell>VDate</CTableHeaderCell>
                        <CTableHeaderCell>Narration</CTableHeaderCell>
                        <CTableHeaderCell>Amount</CTableHeaderCell>
                        <CTableHeaderCell></CTableHeaderCell>
                    </CTableRow>
                   </CTableHead>
                   <CTableBody>
                    {
                       prdObj.length === 0? '': prdObj.map((item, index)=>{
                        return(
                            <CTableRow>
                            <CTableDataCell>{item.acc_number}</CTableDataCell>
                            <CTableDataCell>{item.tdate}</CTableDataCell>
                            <CTableDataCell>{item.line_narration}</CTableDataCell>
                            <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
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
              { permissions.indexOf("VIEW_STATEMENT") > -1? 
              <LoadingButton
          color="primary"
          onClick={handleSubmit}
          variant="contained"
           endIcon={<SendIcon />}
          loadingPosition="end"
        >
          <span>SUBMIT</span>
        </LoadingButton>
                : ''}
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
export default payment_Voucher;