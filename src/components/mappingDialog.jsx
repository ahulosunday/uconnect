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
import { useNavigate } from 'react-router-dom';
import validateForm from './validateForm';
export default function MappingsDialog(props) {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate()

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async e =>{
      if(validateForm('validateForm') === 0){
      const code = document.getElementById('code').value
      if(code === '' || code === null){
        showToastMessage('Please enter valid registration Code','error')
      }
      else{
        trackPromise(
          app.get(`/code/${code}/`,{})
          .then(res =>{
            const data = res.data
            if(data === null){
            showToastMessage('Invalid Regitration code found!', 'error')
            }
            else
          {const diff = moment().subtract(Date(data.user_rrr.expired_date), 'years')
          if(diff < 0) showToastMessage( 'Registration has expired','error')
          else{
            navigate('/form/register/add', {state:data.user_rrr})
          }}
          })
          .catch(err=>{
            showToastMessage(err.err, 'error')
          })
        )
      }
      }
  }
 React.useEffect(()=>{
	if(props.name.length < 2){
		showToastMessage('error', 'error')
	}

 }, [])
  return (
    <div>
    <form className='validateForm'>
      <Button variant="outlined" onClick={handleClickOpen}>
       Do map now
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Mapping the selected items to the account.</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Please the account you want to map the items to:
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            id="code"
            label="Registration Code"
            type="text"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Continue</Button>
        </DialogActions>
      </Dialog>
      </form>
    </div>
  );
}