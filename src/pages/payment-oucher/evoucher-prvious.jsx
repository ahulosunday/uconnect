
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
import { AiOutlineCheckCircle } from "react-icons/ai";
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Print from "@mui/icons-material/Print";
import Check from "@mui/icons-material/Check";

const payment_Voucher_Previous = () =>{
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
    const [data, setData] = useState([]);
    const [expanded, setExpanded] = React.useState(false);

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

    const loadData = async e =>{
        await app.get('/get-evoucher/list/all/1/2')
        .then(res =>{
          setData(res.data);
         
        })
        .catch(err=>{

        })

    }
    loadData()

 }, [location, counter])


 const handleChanges = async e =>{
	setData(prev =>({ ...prev, [e.target.name] : e.target.value}))
	}
const handleSubmit = async e =>{
    try{
        data['account_id'] = document.getElementById('account_id').value
        if(data.account_id === '' || data.account_id === 0){
            showToastMessage('Error occured, account not selected ...', 'error')
        }
        else{
    await app.post('/pv-header/add',{header: data, detail: prdObj})
    .then(res=>{
        showToastMessage(res.data.header, res.data.errs)
        navigate('/print/PV/1/0', {state:{id: res.data.ids}})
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
  
const handlePost = async(e)=>{
    try{
        const item = e.target.id.split('&')
  if( item[0]=== 'Pending'){
    await app.post('/pv-header/js/post/journal/1',{id: item[1], entity_id: currentUser.id}).then(res=>{
        setcounter(Math.random() * 10);
      showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
    }).catch(err=>{
showToastMessage('Error occured: ' + err, 'error')
    })

  }
  else{
    showToastMessage('Already posted ...', 'error')
    return
  }
    }
    catch(err){

    }
}
    const handleChange = (panel) => (event, isExpanded) => {
      setExpanded(isExpanded ? panel : false);
    };
 const handleDelete = async e =>{
  try{
    const id = e;
    const i = confirm('Are you sure that you want to delete ...?')
 if(!i) {
  return
 } 
       await app.delete(`/pv-header/${id}`).then(res=>{
        setcounter(Math.random() * 10);
    showToastMessage('Transaction complete with status: ' + res.statusText, 'info')
    }).catch(err=>{
    showToastMessage('Error occured: ' + err, 'error')
    })
}
  catch(err){
    showToastMessage('Error occured: ' + err, 'error')
  }
 }
    return(
    <>
         <CRow >
<CCol xs={12} >
        <CCard className="mb-12" >
      
          <CCardBody>
          <DocsExample add="E-VOUCHER LIST">
                   
          {
                         data.length === 0? '': data.map((item, index) =>(
                       <Accordion expanded={expanded === 'panel' + index} onChange={handleChange('panel' + index)}>
                         <AccordionSummary
                           expandIcon={<ExpandMoreIcon />}
                           aria-controls="panel1bh-content"
                           id="panel1bh-header"
                         >
                           <Typography sx={{ width: '100%', flexShrink: 0 }}>
                         
                           <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
                  <CTableHead>
                  <CTableRow>
                      <CTableHeaderCell>Date</CTableHeaderCell>
                     <CTableHeaderCell>VNo#</CTableHeaderCell>
                      <CTableHeaderCell>RefNo</CTableHeaderCell>
                      <CTableHeaderCell>Narration</CTableHeaderCell>
                      <CTableHeaderCell>Amount</CTableHeaderCell>
                      <CTableHeaderCell>EditedBy</CTableHeaderCell>
                      <CTableDataCell>Status</CTableDataCell>
                      <CTableDataCell></CTableDataCell>
                  </CTableRow>
                  </CTableHead>
                  <CTableBody>
                 
                            
                     
                            <CTableRow>
                            <CTableDataCell>{formatDate(new Date(item.vdate))}</CTableDataCell>
                            <CTableDataCell>{item.voucherno}</CTableDataCell>
                            <CTableDataCell>{item.batchno}</CTableDataCell>
                            <CTableDataCell>{item.narration}</CTableDataCell>
                            <CTableDataCell>{formatCurreny.format(item.amount)}</CTableDataCell>
                            <CTableDataCell>{item.user?.email}</CTableDataCell>
                            <CTableDataCell title={item.approved?  'Posted': 'Pending'}> { permissions.indexOf("POST_PV") > -1? <Link onClick={handlePost} id={item.approved?  'Posted': 'Pending' + '&' + item.id}>{item.approved? <Check /> : 'Pending'}</Link>: ''}</CTableDataCell>
                            <CTableDataCell>
                           {item.approved? '': permissions.indexOf("DELETE_PV") > -1? <><Link id={item.id}  onClick={()=>handleDelete(item.id)} title="Delete"><DeleteIcon  /></Link> | </>: ''} <Link to={'/print/PV/1/0'}  state={{id: item.id}} title="print"><Print /></Link>
                            </CTableDataCell>
                            </CTableRow>
                      
                                       
</CTableBody>
                  </CTable>
                  
                           </Typography>
                         
                         </AccordionSummary>
                         <AccordionDetails>
                           <Typography>
                           <CTable striped style={{fontSize:'12px'}} align="middle" responsive>
                  <CTableHead>
                  <CTableRow>
                      <CTableHeaderCell>Date</CTableHeaderCell>
                      <CTableHeaderCell>EXPENSE NAME</CTableHeaderCell>
                      <CTableHeaderCell>NARRATION</CTableHeaderCell>
                      <CTableHeaderCell>AMOUNT</CTableHeaderCell>
            
                  </CTableRow>
                  </CTableHead>
                  <CTableBody>
                 
                            
                      {
                         item?.pv_details?.length === 0? '': item?.pv_details?.map((items) =>(
                            <CTableRow>
                            <CTableDataCell>{formatDate(new Date(items.tdate))}</CTableDataCell>
                            <CTableDataCell>{items.acc_number}</CTableDataCell>
                            <CTableDataCell>{items.line_narration}</CTableDataCell>
                            <CTableDataCell>{formatCurreny.format(items.amount)}</CTableDataCell>
                            </CTableRow>
                        )
                    )
                      }
                                       
</CTableBody>
                  </CTable>
                           </Typography>
                         </AccordionDetails>
                       </Accordion>
                 
                    
                )
            )
              }
                   
                  

                  </DocsExample>
                      </CCardBody>
                      </CCard>
                      </CCol>
                      </CRow>
 
                      </>
                    
    )
}
export default payment_Voucher_Previous;