import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import showToastMessage from './toast';
import { trackPromise } from 'react-promise-tracker';
import app from '../helpers/axiosConfig';
import moment from 'moment';
import { Link, useNavigate } from 'react-router-dom';
import validateForm from './validateForm';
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
  CFormSelect,
  CFormInput,
} from '@coreui/react'
import { AuthContext } from '../context/authContext';
import { useContext } from 'react';
export default function ChartDialog(props) {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate()
  const [accounttype, setAccounttype] = React.useState([])
  const [chartname, setChartname] = React.useState('')
  const [chartCode, setChartCode] = React.useState('')
  const [loading, setLoading] = React.useState(false);
  const {currentUser, permissions } = React.useContext(AuthContext);
  const [parents, setParents] = React.useState('')
const [parentid, setParentid] = React.useState(0)
const [acct_type, setAcc_type] = React.useState('')
  const handleClickOpen = () => {
    setOpen(true);
  };
  React.useEffect(()=>{
    const loadaccountType = async e =>{
      await app.get('/account/type/').then(results =>{
        setAccounttype(results.data)
      }).catch(err =>{
        showToastMessage(err, 'error')
        
      })
      
    
    }
    const getselectedchart = async e =>{
      await app.get(`/chart/of/account/getChartofaccount/${props.id}`).then(res=>{
        setChartname(res.data['name'])
        setChartCode(res.data['accountCode'])
        setParents(res.data['isParent'])
        setParentid(res.data['parendId'])
        setAcc_type(res.data['acc_type_id'])
      }).catch(err=>{
        showToastMessage('Error occured: ' + err, 'err')
      })
    }
loadaccountType();
getselectedchart();

  }, [props.id])

  const handleClose = () => {
    setOpen(false);
    navigate('/chart/of/account/')
  };
  
  const handleUpdate = async e =>{
    const code = document.getElementById('code').value
      const name = document.getElementById('name').value
           const id = props.id
           if(code ==='' && name === '')
           showToastMessage('Please fill the form correctly ...', 'error')
          else{
      await app.put(`/chart/of/account/${id}`, {accountCode: code,  name: name}).then(resp=>{
      showToastMessage('Update complete successfully', 'success')
      }).catch(errs=>{
        showToastMessage(errs, 'error')
      })
    }
  }
  const handleSubmit = async e =>{
      if(validateForm('validateForm') === 0){
        var acc_type;
      const code = document.getElementById('code').value
      const name = document.getElementById('name').value
      const isparent = document.getElementById('isparent').checked? 1: 0
      const inuse = document.getElementById('inuse').checked? 1: 0
      if(parentid === 0 && parents === '1'){
       acc_type = document.getElementById('acc_type').value;
      }
      else{
         acc_type = acct_type
      }
      const id = props.id
      const a = moment()
      if(code === '' || code === null){
        showToastMessage('Please enter valid account Code','error')
      }
      else if(name ==='' && name === null){
        showToastMessage('Account name cannot be empty ...', 'error')
      }
      else{
               
          await app.post('/chart/of/account/',{accountCode: code , lineCode: 1, name: name,parendId: id, levelCode: 1, isParent: isparent, inuse: inuse, entity_id:currentUser.id , acc_type_id: acc_type, tdate: a }).then(res=>{
            showToastMessage('Record added successfully','success')
          }).catch(err=>{
            showToastMessage('Unable to add record, reason: ' + err,'error')
          })
         
       
      }
      }
  }
  return (
    <div>
    <form className='validateForm'>
      <div variant="outlined" onClick={handleClickOpen}>
       {props.name}
      </div>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>CHART OF ACCOUNT</DialogTitle>
        <DialogContent>
          <DialogContentText>
          <b> { chartCode + ' - ' + chartname }</b> 
          </DialogContentText>
         { props.name ==='EDIT'? '':<> <CRow>
            <CCol xs={12}>
        
         { (parentid === 0 && parents === '1')?
         <>Account Type
         <CFormSelect name="types" id="acc_type">
         <option key={0} value={0}>--select--</option>
          {
            
           accounttype.length === 0? '': accounttype.map((item)=>{
             return(<option key={item.id} value={item.id}>{item.name} </option>)
            })
          }
         </CFormSelect></>
         :''}
         </CCol>
            </CRow>
            <CRow>
              <CCol xs={12}>
                 <TextField
            autoFocus
            margin="dense"
            id="code"
            label="Account Code"
            type="text"
            fullWidth
            variant="standard"
          />
              </CCol>
            </CRow>
            <CRow>
              <CCol xs={12}>
                 <TextField
            autoFocus
            margin="dense"
            id="name"
            label="Account Name"
            type="text"
            fullWidth
            variant="standard"
          />
              </CCol>
            </CRow>
            <CRow>
              <CCol xs={6}>
                IsParent?
                <input type='checkbox' id="isparent"  />
              </CCol>
              <CCol xs={6}>
                InUse?
                <input type='checkbox' checked={true} id="inuse"/>
              </CCol>
            </CRow></>}
        </DialogContent>
        <DialogActions>
          {props.name === 'EDIT'? <> Are sure you want change? <Button onClick={handleUpdate}>Save</Button></>: <div>
          { parents === '1'? permissions.indexOf("ADD_CHARTOFACCOUNT") > -1? <Button onClick={handleSubmit}>Save</Button>:'':''}
          
           {permissions.indexOf("EDIT_CHARTOFACCOUNT") > -1?<Button ><ChartDialog name ="EDIT" id ={props.id}/></Button>:''}
           {permissions.indexOf("DELETE_CHARTOFACCOUNT") > -1? <Button>
           <Link to={'/delete'}  state={props.id +'&/chart/of/account/&/chart/of/account/'} className="delete" style={{color:'red', textDecoration:'none'}}>Delete</Link>
           </Button>:''}
           </div>}
           <Button onClick={handleClose}>Close</Button>
          
        </DialogActions>
      </Dialog>
      </form>
    </div>
  );
}