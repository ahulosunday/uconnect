import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function AccordionExpandDefault() {
  return (
    <div>
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Expanded by default</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            <CRow>
                    <CCol xs={12} style={{fontSize:'12px'}}>
                   <CCard className="mb-12" >
                     <CCardBody className='validateForm'>
                       <DocsExample add="Create visits "> 
                     <CRow>
                     <CCol xs={12} xl={12}>
                     
                 <FormLabel row id="demo-radio-buttons-group-label">Patient Type</FormLabel>
                 <RadioGroup
                 row
                   aria-labelledby="demo-radio-buttons-group-label"
                   name="patient_type"
                   id='patient_type'
                  
                 >
                   <FormControlLabel value={state['type']}  checked={true} control={<Radio />} label={state['type']} />
                 </RadioGroup>
                  </CCol>
                     </CRow>
                       <CRow>
                       <CCol xs={12} xl={6}>
                           <label>Date visit starts</label>
                           <CFormInput name='date_visit_start'  type='date' onChange={handleChange} />
                         </CCol>
                       <CCol xs={12} xl={6}>
                      <label> Patient Name</label>
                      <CFormInput type="text" onChange={handleChange} id="ids" name='fulname' value={state['name']}
                     style={{width: '100%', borderTop:'none'}} />
                       </CCol>
                       </CRow>
                       <CRow>
                         <CCol xs={12} xl={6}>
                           <label>Category</label>
                           <CFormSelect name='category' onChange={handleChange} >
                             <option value={'Outpatient'}>Outpatient</option>
                             <option value={'Antenatal'}>Antenatal</option>
                             <option value={'Inpatient'}>Inpatient</option>
                             <option value={'Emergency'}>Emergency</option>
                             <option value={'Immunization'}>Immunization</option>
                             <option value={'Maternity'}>Maternity</option>
                             </CFormSelect>
           
                         </CCol>
                         
                         
                       <CCol xl={6} xs={12}>
                         <label>Date Visit end</label>
           <CFormInput type='date' name="date_visit_ended" onChange={handleChange} />
                       </CCol>
                       </CRow>
                       <CRow>
                      
                       <CCol xs={12} xl={6}>
                           <label>Professional</label>
                           <CFormInput name='profession' type='text' onChange={handleChange} />
                         </CCol>
                         <CCol xs={12} xl={6}>
                           <label> status</label>
                           <CFormInput name=' status' type='text' placeholder='ongoing' onChange={handleChange} />
                         </CCol>
                         
                       </CRow>
                       <CRow>
                       <CCol xs={12}>
                    Reason for visits
                    <CFormTextarea name="type" onChange={handleChange} ></CFormTextarea>
                   
                    </CCol>
                       </CRow>
                     
           
                       <CRow>
                  <CCol xs={12}  xl={6}>
                  <br />
                  { (permissions.indexOf("ADD_VISITS")) > -1? 
                    <Stack direction="row" spacing={1}> <LoadingButton size="small"
                     endIcon={<SendIcon />}
                     loading={loading}
                     loadingPosition="end"
                     variant="contained"
                     onClick={handleSubmit}
                   >
                     <span>Submit</span>
                   </LoadingButton>
                  
                  </Stack> : '' 
                  }
                  
                  </CCol>
                  </CRow>
           
                        </DocsExample>
                        </CCardBody>
                        </CCard>
                        </CCol>
                        </CRow>
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">Header</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <DocsExample add='List of visits'>
        <CTable border={1}>
          <CTableRow>
            <CTableDataCell>
              Date
            </CTableDataCell>
            <CTableDataCell colSpan={4}>
              Type
            </CTableDataCell>
            <CTableDataCell>
              Date Visit ended
            </CTableDataCell>
            <CTableDataCell></CTableDataCell>
          </CTableRow>
      
{
  visit.length === 0? '': visit.map((item)=>{
    return(
<CTableRow>
            <CTableDataCell>
              {item.date_visit_start}
            </CTableDataCell>
            <CTableDataCell colSpan={4}>
             {item.type}
            </CTableDataCell>
            <CTableDataCell>
             {item.date_visit_ended}
            </CTableDataCell>
            <CTableDataCell>
            
            {moment(new Date(item.date_visit_ended)).format('YYYY-MM-DD') <= moment(new Date()).format('YYYY-MM-DD')? '':<><Button  style={{color:'red'}} value={item.id} onClick={handleClosed} title='Closed'><FiInfo /></Button>
            <Button color="secondary" title='Triage' onClick={triage}><FiAlertCircle /></Button></>
            }
            </CTableDataCell>
          </CTableRow>
    )
  })
}
          

        </CTable>
      </DocsExample>
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}