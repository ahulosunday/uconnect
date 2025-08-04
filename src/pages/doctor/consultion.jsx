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
import {
  CChartBar,
  CChartDoughnut,
  CChartLine,
  CChartPie,
  CChartPolarArea,
  CChartRadar,
} from '@coreui/react-chartjs'
import { DocsCallout } from '../../components'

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

import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import ContentCut from '@mui/icons-material/ContentCut';
import ContentCopy from '@mui/icons-material/ContentCopy';
import ContentPaste from '@mui/icons-material/ContentPaste';
import Cloud from '@mui/icons-material/Cloud';
import { AiFillEdit } from 'react-icons/ai';

 const Consulting = () =>{
  const [samle, setSample] = useState([])
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState([])
         const [visit, setVisit] = React.useState([]);
          const [open , setOpen] = useState(false)
          const [data, setData] = useState([])
         const [states, setstate]=useState([])
       const [country, setcountry] = useState([])
       const [lga, setLga] = useState([])
       const [dataHmo, setDataHmo] = useState([])
       const [patient_prescription_id, setpatient_prescription_id] =useState([])
       const [patient, setPatient] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [value, setValue] = useState([])
      const [insurance, setInsurance] = useState([])
      const [ovalues, setOvalues] = useState('')
      const [amount, setAmount] = useState(0)
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
       const random = () => Math.round(Math.random() * 100)
      const [inputs, setInputs] = useState({

      })
 useEffect(()=>{
  if(state === null || id ===null ){
    navigate('/')
  }
  if(!(permissions.indexOf("DOCTOR") > -1)){
    navigate('/')
}
  const patient = async(e)=>{
    try{
 await app.get(`/patient/${state?.id}`).then( async res=>{
  setData(res.data)
  setcountry(res.data.country.name)
  setLga(res.data.lga.name)
  setstate(res.data.state.name)
  if(res.data.has_insurance === 1){
    await app.get(`/patient/patient/principal/getAllDependant/${res.data.id}/`).then( async result =>{
      
    setDataDependant(result.data)
    await app.get(`/patient-insurance/1/2/${res.data.id}`).then(async op=>{
       setDataHmo(op.data)
       setpatient_prescription_id(op.data[0])
       
       })
    .catch(er=>{
       showToastMessage(er, 'error')
    })
    }).catch(rest =>{
     showToastMessage(rest, 'error')
    })
  }

 }).catch(err=>{

 })
    }
    catch(err){
 showToastMessage(err, 'error')
    }
}
patient()
const loadvisit = async e =>{
  try{
await app.get(`/selectbyID/${id}`).then(res=>{
  setVisit(res.data)
})
  }catch(err){

  }
}
loadvisit()

 }, [id])

 return(
     <CCard>
      <ImageUl id={state?.id} />
      
      
        
        
        <CCard>
         <CCardBody>
<CRow>
      <CCol xl={2}>
         <CCard className="mb-4">
      <Paper sx={{ width: 320, maxWidth: '100%' }}>
      <MenuList>
        <MenuItem>
          <Link to={'/alert/'} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit?.status }} style={{textDecoration:'none', color:'black'}}> Alert</Link>
         </MenuItem>
        
        {
        <MenuItem>
          <Link to={'/consultation/'} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit?.status }} style={{textDecoration:'none', color:'black'}}>Consultation</Link>
         </MenuItem>
         }
        <MenuItem>
           <Link to={'/diagnose/list/'} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status}} style={{textDecoration:'none', color:'black'}}>Diagnosis</Link>
       </MenuItem>
        <MenuItem>
         <Link to={'/imagingpage/'}  state = {{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit?.status   }}   style={{textDecoration:'none', color:'black'}}>Investigation</Link>
         </MenuItem>
        <MenuItem>
         
          
            <Link to={'/prescription/'} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status, has_insurance: data.has_insurance , patient_prescription_id: patient_prescription_id.id, patientGroup: 'Consultation', ante_natal_id: null, surgery_id: null, immunization_id: null}} style={{textDecoration:'none', color:'black'}}> Prescription</Link>
        
         
        </MenuItem>
        
       
        <MenuItem>
         
         
             <Link to={'/allerges/'} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status }} style={{textDecoration:'none', color:'black'}}> Allergies</Link>
        
          
        </MenuItem>

<MenuItem>
<Link to={'/surgery/'} state = {{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status   }} style={{textDecoration:'none', color:'black'}} >Surgery</Link>
</MenuItem>
          <MenuItem>
          
             <Link to={'/lab/'} state ={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status  }} style={{textDecoration:'none', color:'black'}}>Test</Link>
        
        
        </MenuItem>

           <MenuItem>
          <Link to={'/service/con/add'} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status }} style={{textDecoration:'none', color:'black'}}>
         Services
       </Link>     
        </MenuItem>
         <MenuItem>
          
             <Link to={'/physical/'} state ={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status  }} style={{textDecoration:'none', color:'black'}}>Physical Exam.</Link>
        
        
        </MenuItem>

     
        

      
      </MenuList>
    </Paper>
    </CCard>
    </CCol>
    <CCol xl={9}>
      <CCol xs={12}>
            <CCard className="mb-4">
              <CCardBody>
                <CChartLine
                  data={{
                    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July','August', 'September', 'October', 'November', 'December'],
                    datasets: [
                      {
                        label: 'Diagnosis',
                        backgroundColor: 'rgba(220, 220, 220, 0.2)',
                        borderColor: 'rgba(220, 220, 220, 1)',
                        pointBackgroundColor: 'rgba(220, 220, 220, 1)',
                        pointBorderColor: '#fff',
                        data: [random(), random(), random(), random(), random(), random(), random()],
                      },
                      {
                        label: 'Patient',
                        backgroundColor: 'rgba(151, 187, 205, 0.2)',
                        borderColor: 'rgba(151, 187, 205, 1)',
                        pointBackgroundColor: 'rgba(151, 187, 205, 1)',
                        pointBorderColor: '#fff',
                        data: [random(), random(), random(), random(), random(), random(), random()],
                      },
                    ],
                  }}
                />
              </CCardBody>
            </CCard>
          </CCol>

    </CCol>
       
      </CRow>
         </CCardBody>
        </CCard>
        </CCard>
      )
 }
 export default Consulting