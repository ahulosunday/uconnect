import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
import { AiFillEye } from 'react-icons/ai';

const viewtriage = () =>{
const [data, setData] = useState([])
    const [loading, setLoading]= useState(false)
          const {currentUser, permissions } = useContext(AuthContext);
          const navigate = useNavigate()
          const state  = useLocation().state

      useEffect(()=>{
        if(!(permissions.indexOf("VIEW_TRIAGE") > -1)){
     navigate('/')
        }
       if(state ===null){
            navigate('/')
        }
    const view = async e =>{
    try{
        await app.get(`/triages/${state['id']}/`).then(res=>{
         setData(res.data)
        
        }).catch(err=>{

        })
    }catch(err){

    }
 }
 view();

}, [state])
const goback = ()=>{
    history.back();
}
return(

<CCard >
   <ImageUl id={state['id']} />
<CCardBody>
<DocsExample add='Triage History'>
     {((permissions.indexOf("ADD_TRIAGE") > -1)) &&
    <button style={{color:'lightblue', border: 'none'}}><Link  to={`/triages/${state?.visit_id}`} state={state} style={{textDecoration:'none'}}>New</Link></button>
}
<CTable striped style={{fontSize:'12px'}}>
        <CTableHead>
        <CTableRow>
        <CTableHeaderCell>Date Visit </CTableHeaderCell>
        <CTableHeaderCell>Date Visit Ended</CTableHeaderCell>
        <CTableHeaderCell>Triage Arrival Time</CTableHeaderCell>
        <CTableHeaderCell>Triage Mode of Arrival</CTableHeaderCell>
        <CTableHeaderCell>AttendedBy</CTableHeaderCell>
        <CTableHeaderCell>Last_updated</CTableHeaderCell>
        <CTableHeaderCell></CTableHeaderCell>
        </CTableRow>
        </CTableHead>
        <CTableBody>
            {
            data.length ===0? '': data.map((item)=>{
            return(
            <CTableRow>
                <CTableDataCell> {moment(item.date_visit_start).format('llll')} </CTableDataCell>
                <CTableDataCell>{moment(item.date_visit_ended).format('llll')}</CTableDataCell>
                <CTableDataCell>{moment(item.arrival_time).format('llll')}</CTableDataCell>      
                <CTableDataCell>{item.mode_of_arrival}</CTableDataCell>          
                <CTableDataCell>{(item.user.email)}</CTableDataCell>
                <CTableDataCell>{moment(item.updatedAt).format('llll')}</CTableDataCell>
                <CTableDataCell><Link state={item?.id} to={'/triage/view/1/'+state['id']}><AiFillEye size={16} /></Link ></CTableDataCell>
            </CTableRow>
                )
            })
        }
        </CTableBody>
    </CTable>
</DocsExample>
</CCardBody>
</CCard>
)}
export default viewtriage