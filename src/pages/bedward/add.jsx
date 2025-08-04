import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';

const Addbedward =  () =>{
    const [measure, setMeasure] = useState([]);
    const [dosage, setDosage] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id,
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{
        
        if(!(permissions.indexOf("VIEW_BEDWARD") > -1)){
            navigate('/')
        }
            
        const load = e =>{
            if(permissions.indexOf("ADD_BEDWARD") > -1){
              setcanAdd(true) 
            }
            
            }
            load()
        const measurement = async e =>{
            try{
             await app.get('/service').then(res=>{
               setMeasure(res.data)
            
             })
            }
            catch(err){

            }
            if(state === null ){
            
            }
            else{
            
                await app.get(`/bedward/${state}`).then(res=>{
                     setInputs(res.data)
                }).catch(err=>{
            
                })
            }
            
        }
      
        measurement()
    }, [ navigate])

    const handleSubmit = async e =>{
        try{
            setLoading(true)
            if(state === null){
    
            await app.post('/bedward/', inputs).then(res=>{
                showToastMessage('Record created succesfully ...', 'success')
                setLoading(false)
            }).catch(err=>{
                setLoading(false)
                showToastMessage('Unable to add ...', 'error')
            })}
            else{
                inputs.id = state

             await app.put('/bedward/update/', inputs).then(res=>{
                setLoading(false)
              showToastMessage('Update is successful', 'success')
             }).catch(err=>{
                showToastMessage('Error occured ...' + err, 'error')
              setLoading(false)
             })
            }
        }
        catch(err){
    
        }
    }

return(
    <CCol xl={10}>
<CCard>
    <CCardHeader style={{backgroundColor:'Window', fontFamily:'sans-serif', fontSize:20}} ><b>Add Ward</b></CCardHeader>
    <CCardBody>
        <CTable>
            <CRow>
                <CTableDataCell>
                <TextField name='name'helperText="Name" label="Name" onChange={handleChange} value={inputs.name}   />

                <TextField name='occupant_type' helperText="Occupant Type" label="Occupant Type" onChange={handleChange} value={inputs.occupant_type}   />

                <TextField select name='service_id' helperText="Nature Service Type" label="Service Type" onChange={handleChange} value={inputs.service_id ?? ''}   >
                    {
                        measure.map((item) =>{
                            return(
                                <MenuItem value={item.id}>{item.name}</MenuItem>
                            )
                        })
                    }

                    </TextField>
 
           </CTableDataCell>
                <CTableDataCell>
                <Stack direction="" spacing={1}> <LoadingButton size="small"
                       endIcon={<SendIcon />}
                       loading={loading}
                       loadingPosition="end"
                       variant="contained"
                       onClick={handleSubmit}
                     >
                       <span>
                        {state ===null? 'Submit':'Update'}</span>
                     </LoadingButton>  {'  |'}         <Goback url='/bedward/' />
                   
                    
                    </Stack>
                </CTableDataCell>
            </CRow>
        </CTable>
    </CCardBody>
</CCard>
</CCol>
)
}
export default Addbedward