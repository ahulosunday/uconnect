import React, { useContext, useEffect, useState } from 'react'
import { CButton, CCard, CCardBody, CCardFooter, CCardHeader, CCardText, CCardTitle, CCol, CRow, CTable, CTableDataCell, CTableRow } from '@coreui/react'

import { flagSet } from '@coreui/icons'
import DocsCallout from '../../components/DocsCallout.js'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import app from '../../helpers/axiosConfig.js'
import DocsExample from '../../components/DocsExample.js'
import formatDate from '../../components/formatDate.js'
import { Button, FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { AuthContext } from '../../context/authContext.js'
import showToastMessage from '../../components/toast.jsx'
import baseURLStatic from '../../helpers/imageUrl.js'
import moment from 'moment'


const PatientDetails = () => {
    const loc = useLocation().state
    const patient_id = loc.id
    const [data, setData] = useState([])
    const [dataHmo, setDataHmo] = useState([])
    const [patient_prescription_id, setpatient_prescription_id] = useState([])
    const [dataDependant, setDataDependant] = useState([])
    const [inputs, setInputs] = useState({})
    const navigate = useNavigate()
    const [lga, setLga] = useState ('')
    const [state, setstate] = useState ('')
    const [country, setcountry] = useState ('')
    const [visit_id, setVisit_id] = useState(0)
       const {currentUser, permissions } = useContext(AuthContext);
       let { id } = useParams();
    useEffect(()=>{

        const patient = async(e)=>{
            try{
         await app.get(`/patient/${patient_id}`).then( async res=>{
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

            }
        }
patient()
    }, [patient_id])

    const handleChange = ()=>{
      if(data.patient_type === 'Patient' && data.has_insurance === 0){
      navigate('/patient/1',{state: data.id})
      }
      else if(data.patient_type ==='dependent' && data.has_insurance === 1){
         navigate('/dependant/payment/1',{state: data.id})
      }
      else{
         navigate('/principal/payment/1',{state: data.id})
      }
    }

 const handleChangeRadio = async e =>{
  
      var patient_type = document.getElementsByName('patient_type');
  var radio;
  for(var i = 0; i < patient_type.length; i++){
      if(patient_type[i].checked){
          radio = patient_type[i].value;
      }
  }
  if(radio === 'Visits'){
navigate('/visits/0', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status }})
   
  }
  if((loc.visit_id ===null) || (loc.visit_id === 0)){}
  else{
   if(radio === 'Diagnosis'){
      navigate('/diagnose/list/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status, }})
      }

      if(radio === 'Complains'){
         navigate('/complaint/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth , visit_id: loc.visit_id, status: loc.status }})
         }
         
      if(radio === 'Allergies'){
         navigate('/allerges/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status }})
         }

         if(radio === 'Prescription'){
           
            navigate('/prescription/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status, has_insurance: data.has_insurance , patient_prescription_id: patient_prescription_id.id}})
            }
           
               if(radio === 'Physacal_exam'){
                  navigate('/physical/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status  }})
                  }
                  if(radio === 'GOPDConsultation'){
                     navigate('/consultation/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status  }})
                     }
                     if((radio === 'Investigation')){
                        navigate('/imagingpage/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: loc.visit_id, status: loc.status  }})
                        
                     }
                  
  }           
}
      
  return (
    <>
    {/*(id ==='1') ? 
    <CCard className="mb-4">
    <CCardHeader>
   
            <RadioGroup row
                aria-labelledby="demo-radio-buttons-group-label"
                onClick={handleChangeRadio}
                name='patient_type'
               
              >
                <FormControlLabel value="Visits" control={<Radio />} label="visits" />
                <FormControlLabel value="Complains" control={<Radio />} label="Complains" />
                <FormControlLabel value="Diagnosis" control={<Radio />} 
                label="Diagnosis" />
                 <FormControlLabel value="Prescription" control={<Radio />} 
                label="Prescription" />
                <FormControlLabel value="Allergies" control={<Radio />} 
                label="Allergies" />
                <FormControlLabel value="Physacal_exam" control={<Radio />} 
                label="Physical Examination" />
                <FormControlLabel value="Admission" control={<Radio />} label="Admission" />
                <FormControlLabel value="Lab Test" control={<Radio />} label="Lab Test" />
                <FormControlLabel value="Immunization" control={<Radio />} label="Immunization" />
                <FormControlLabel value="Investigation" control={<Radio />} label="Investigation" />
                <FormControlLabel value="GOPDConsultation" control={<Radio />} label="GOPD Consultation" />
                <FormControlLabel value="SpecialistConsultation" control={<Radio />} label="Specialist Consultation" />
                <FormControlLabel value="Billings" control={<Radio />} label="Billings" />
              </RadioGroup>
              </CCardHeader>
              </CCard>
:'' */}

      <DocsCallout
        name="Patient Detail"
        href='/patient/'
        content={data.hospital_id + ' ' + data.firstname + ' ' + (data.middlename? data.middlename : '' ) + ' ' + data.lastname}
      />
      <CCard className="mb-4" style={{fontFamily:'monospace'}}>
        <CCardHeader style={{backgroundColor:'aliceblue'}}>Patient Basic Information</CCardHeader>
        <CCardBody>
          <CRow>
            <CCol xs={12} xl={6}>
            <CCard className="mb-4">
          <CCardBody>
            <CTable>
               <CTableRow>
                  <CTableDataCell colSpan={4}>
                     <img height={120}  width={120} src={ `${baseURLStatic}${data.photo}`} style={{alignItems:'end'}} />
                  </CTableDataCell>
               </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       HOSPITAL NO#
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.hospital_id}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       NAME
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.firstname + ' ' + (data.middlename? data.middlename : '' ) + ' ' + data.lastname}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       MOBILE NO#
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.phone}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       SEX
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.gender}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       EMAIL ADDR#
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.email}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       ADDRESS
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.address}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       DATE REGISTERED
                    </CTableDataCell>
                    <CTableDataCell>
                       {formatDate(new Date(data.createdAt))}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                  <CTableDataCell colSpan={4}>
                  <hr/>
                  </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                      DOB
                    </CTableDataCell>
                    <CTableDataCell>
                       {formatDate(new Date(data.date_of_birth))}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                      Age
                    </CTableDataCell>
                    <CTableDataCell>
                       {moment().diff(data.date_of_birth, 'years',false)}
                    yrs old</CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                      RELIGION
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.religion}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                      MARITAL STATUS
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.marital_status}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                    COUNTRY
                    </CTableDataCell>
                    <CTableDataCell>
                       {country}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       STATE
                    </CTableDataCell>
                    <CTableDataCell>
                    {state}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                    <CTableDataCell>
                       LGA
                    </CTableDataCell>
                    <CTableDataCell>
                    {lga}
                    </CTableDataCell>
                </CTableRow>
                
            </CTable>
        
          </CCardBody>
        </CCard>
            </CCol>
            <CCol xs={12} xl={6}>
            <CCard className="mb-4">
          <CCardBody>
<CTable>
<CTableRow>
                    <CTableDataCell>
                       NEXT OF KIN#
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.next_of_kin_name}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                       ADDR
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.next_of_kin_address}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                       PHONE
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.next_of_kin_phone}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                       RELATIONSHIP
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.next_of_kin_relationship}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                      PATIENT TYPE
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.patient_type}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                      UNDER INSURANCE?
                    </CTableDataCell>
                    <CTableDataCell>
                       {data.has_insurance===1? 'YES' : 'NO'}
                    </CTableDataCell>
                </CTableRow>
                <CTableRow>
                  <CTableDataCell colSpan={4}>
                     <hr />
                  </CTableDataCell>
                </CTableRow>
               
                       {dataHmo.length===0?'':dataHmo.map((to)=>{
                        return(
                           <>
                        <CTableRow>
                <CTableDataCell>
                      INSURANCE
                    </CTableDataCell>
                    <CTableDataCell>
                           {to.insurance.description + '   [' + to.insurance.name + ']'}
                         </CTableDataCell>
                         </CTableRow>
                         <CTableRow>
                         <CTableDataCell>
                           HMO
                         </CTableDataCell>
                         <CTableDataCell>
                         {to.hmo.name}
                       </CTableDataCell>
                </CTableRow>
                <CTableRow>
                         <CTableDataCell>
                           PLAN
                         </CTableDataCell>
                         <CTableDataCell>
                        {to.plan}
                       </CTableDataCell>
                </CTableRow>
                </>  )
               })}
                    
                <CTableRow>
                <CTableDataCell colSpan={2}>
                 <hr />
                    </CTableDataCell>
                    
                </CTableRow>
                <CTableRow>
                <CTableDataCell>
                  DEPENDANT
                 </CTableDataCell>
                  <CTableDataCell>
                     HospitalID</CTableDataCell>  
                </CTableRow>
                
                {
                  dataDependant===''? '':dataDependant.map((re)=>{
                     return(
                        <CTableRow>
               
                    <CTableDataCell>
                       {re.firstname + ' ' + (re.middlename ===null? '':re.middlename) + ' ' + re.lastname}
                    </CTableDataCell>
                    <CTableDataCell>
                       {re.hospital_id}
                    </CTableDataCell>
                </CTableRow>
                     )
                  })
                }
               
                
</CTable>
        
          </CCardBody>
        </CCard>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>
    </>
  )
}

export default PatientDetails
