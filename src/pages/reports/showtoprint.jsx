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

const Show2Print = () =>{
  const [sumTotal, setSumTotal]  = useState(0);
  const [open, setOpen] = React.useState(false);
       const [user, setUser] = useState([])
        const [page, setPage] = useState(1);
        const [data, setData] = useState([]);
		const [dataEwallet, setDataEwallet] = useState([]);
		const [dataRefund, setDataRefund] = useState([]);
        const [loading, setLoading] = useState(true)
        const [ewallet, setEwallet] = useState([])
		const states = useLocation().state?.split('&')
		const batch_no = states? states[1]: 0
		const tablename = states? states[0]: 0
        const service_name = states? states[2]: 0
       
   const {currentUser, permissions } = useContext(AuthContext);
   const navigate = useNavigate()
 
 
useEffect(()=>{
    if(!(permissions.indexOf("VIEW_REPORTS") > -1) || states === null ){
        navigate('/')
    }

//Load which receipt to print========================
const loadPrint = async e =>{
    try{
switch(tablename){
    case 'payment': //Outpts_ ==Outpatients
    const sub = service_name.split('')[0]
    if(sub === 'O'){
        await app.get(`/payment/batch/${batch_no}`).then(res=>{
            setData(res.data)
            navigate(`/out-patient/print/0`, {state: res.data[0].uid + '&' + res.data[0].batch_no + '&' + res.data[0].transid + '/Reprint'})

        }).catch(err=>{

        })
        }
    else{
await app.get(`/payment/batch/${batch_no}`).then(res=>{
            setData(res.data)
            navigate(`/print-receipt/1`, {state: res.data[0].uid + '&' + res.data[0].batch_no + '&' + res.data[0].transid + '/Reprint'})

        }).catch(err=>{
            
        })
    }

    break
    case 'refund': // Outpatients
    if(service_name === 'Outpatients'){
        await app.get(`/refund/refund/batch/${batch_no}/1/3/4/outpatient`).then(res=>{
            setData(res.data)
            navigate('/print-out-patient-refund/1/2', {state: res.data[0].refid + '&' + res.data[0].batchno + '&' + res.data[0].pmode + '/Reprint'})
           
        }).catch(err=>{

        })
        }
    else{
   await app.get(`/refund/refund/batch/${batch_no}/1/3`).then(res=>{
            setData(res.data)
            navigate('/print-receipt/refund/', {state: res.data[0].refid + '&' + res.data[0].batchno + '&' + res.data[0].pmode + '/Reprint'})
           
        }).catch(err=>{

        })
    }

    break
    case 'ewallets': //customer_id
 await app.get(`/ewallet/${batch_no}`).then(res=>{
            setData(res.data)
            navigate('/print-receipt/deposit/details/', {state: res.data.customer_id + '&' + res.data.id + '&' + res.data.pmode + '/Reprint'})
           
        }).catch(err=>{

        })
    break

}
    }
    catch(err){

    }
}

loadPrint()
  }, [currentUser, permissions, navigate, states])

    return (
          <></>
       
       
    )
}

export default Show2Print;