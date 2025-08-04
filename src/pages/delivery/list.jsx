import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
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
import { formatCurreny } from '../../components/formatCurrency';
import SendIcon from '@mui/icons-material/Send';
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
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
import ImageUl from '../../components/staticImage';
import moment from 'moment';
import { Chip } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

const ListDelivery = ()=>{
const [value, setValue] = useState([])
          const [loading, setLoading] = useState(false);
          const [delivery, setDelivery] = useState([])
            const [visit, setVisit] = React.useState([]);
             const [open , setOpen] = useState(false)
             const [data, setData] = useState([])
           const state  = useLocation().state
          const {currentUser, permissions } = useContext(AuthContext);
          const navigate = useNavigate()
            const [inputs, setInputs] = useState({
         
               })

useEffect(()=>{
   if(state === null){
    navigate('/')
       }

    const view = async e =>{
        try{
            setLoading(true)
        await app.get(`/delivery/${state?.id}`).then(res=>{
          setDelivery(res.data)
          setLoading(false)
        })
        }catch(err){
            setLoading(false)
            showToastMessage(err, 'error')
        }
    }
    view()
    }, [])

const goback = ()=>{
    history.back();
}
    return(
        <CCard>
            <ImageUl id={state?.id} />
            <CCardHeader>
             <Chip label='Back' onClick={goback}></Chip> 
            </CCardHeader>
            <CCardBody>
                <DocsExample add='List of deliveries'>
                     <Link to={'/delivery/'} state={state}><Chip label='Add New' ></Chip></Link>
                <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                            <CTableHeaderCell>Condition_of_mother</CTableHeaderCell>
                            <CTableHeaderCell>Condition_of_baby</CTableHeaderCell>
                            <CTableHeaderCell>Mode_of_delivery</CTableHeaderCell>
                            <CTableHeaderCell>Date_of_delivery</CTableHeaderCell>
                            <CTableHeaderCell>Blood_loss_quantity</CTableHeaderCell>
                            <CTableHeaderCell>Birth_weight</CTableHeaderCell>
                            <CTableHeaderCell>Sex</CTableHeaderCell>
                            <CTableHeaderCell>Comments</CTableHeaderCell>
                            <CTableHeaderCell>Baby_immunization_date</CTableHeaderCell>
                            <CTableHeaderCell>Attended_By</CTableHeaderCell>
                            <CTableHeaderCell>CreatedAt</CTableHeaderCell>
                            <CTableHeaderCell>UpdatedAt</CTableHeaderCell>
                            
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        <Loadings loading = { loading} />
                        {delivery.length ===0? '': delivery.map((item)=>(
                        <CTableRow>
                            <CTableDataCell>{state?.hospital_id}</CTableDataCell>
                             <CTableDataCell>{item?.condition_of_mother}</CTableDataCell>
                              <CTableDataCell>{item?.condition_of_baby}</CTableDataCell>
                               <CTableDataCell>{item?.mode_of_delivery}</CTableDataCell>
                                <CTableDataCell>{moment(item?.date_of_delivery).format('lll')}</CTableDataCell>
                                 <CTableDataCell>{item.blood_loss_quantity}</CTableDataCell>
                                 <CTableDataCell>{item?.birth_weight}</CTableDataCell>
                                  <CTableDataCell>{item?.sex}</CTableDataCell>
                                   <CTableDataCell>{item?.comments}</CTableDataCell>
                                    <CTableDataCell>{moment(item?.baby_immunization_date).format('lll')}</CTableDataCell>
                                     <CTableDataCell>{item?.user?.email}</CTableDataCell>
                                      
                                       <CTableDataCell>{moment(item?.createdAt).format('lll')}</CTableDataCell>
                                        <CTableDataCell>{moment(item?.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                </CTable>
                </DocsExample>
            </CCardBody>
        </CCard>
    )
}
export default ListDelivery