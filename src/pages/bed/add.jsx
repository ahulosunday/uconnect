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

const AddBed =  () =>{
    const [measure, setMeasure] = useState([]);
    const [dosage, setDosage] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [bedstatus, setBedstatus] = useState(['Taken', 'Untaken'])
    const [canAdd, setcanAdd]= useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id,
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{
        
        if(!(permissions.indexOf("VIEW_BED") > -1)){
            navigate('/')
        }
            
        const load = e =>{
            if(permissions.indexOf("ADD_BED") > -1){
              setcanAdd(true) 
            }
            
            }
            load()
        const measurement = async e =>{
            try{
             await app.get('/bedward').then(res=>{
               setMeasure(res.data)
            
             })
            }
            catch(err){

            }
            if(state === null ){
            
            }
            else{
            
                await app.get(`/bed/${state}`).then(res=>{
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
            //inputs.status = document.getElementById('status').value
            if(state === null){
            
            await app.post('/bed/', inputs).then(res=>{
                showToastMessage('Record created succesfully ...', 'success')
                setLoading(false)
            }).catch(err=>{
                setLoading(false)
                showToastMessage('Unable to add ...', 'error')
            })}
            else{
                inputs.id = state

             await app.put('/bed/update/', inputs).then(res=>{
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
    <CCardHeader style={{backgroundColor:'Window', fontFamily:'sans-serif', fontSize:20}} ><b>Add Bed</b></CCardHeader>
    <CCardBody>
        <CTable>
            <CRow>
                <CTableDataCell>
                <TextField name='code'helperText="Bed Code" label="Bed Code" onChange={handleChange} value={inputs.code}   />

                <TextField name='bed_type' helperText="Bed type" label="Bed type" onChange={handleChange} value={inputs.bed_type}   />

                <TextField select name='ward_id' helperText="From which ward ..." label="Ward" onChange={handleChange} value={inputs.ward_id ?? ''}   >
                {
                    measure.map((item)=>{
                        return(
                            <MenuItem value={item.id}>{item.name}</MenuItem>
                        )
                    })
                }

                    </TextField>
                    <TextField  select name='status' id='status' helperText="Bed status e.g taken and untaken" label="Bed Status" onChange={handleChange} value={inputs.status === 'Taken'? 'Taken':'Untaken'}  >
                    <MenuItem>--select--</MenuItem>
                        <MenuItem value={'Taken'}>Taken</MenuItem>
                        <MenuItem value={'Untaken'}>Untaken</MenuItem>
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
                     </LoadingButton>  {'  |'}         <Goback url='/bed/' />
                   
                    
                    </Stack>
                </CTableDataCell>
            </CRow>
        </CTable>
    </CCardBody>
</CCard>
</CCol>
)
}
export default AddBed