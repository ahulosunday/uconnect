import * as React from 'react';
import Button from '@mui/material/Button';
import { useLocation, useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import showToastMessage from '../../components/toast';
export default function ChartIdEVoucher2(props) {
      const [open, setOpen] = React.useState(false);
  const navigate = useNavigate()

    const handleClickOpen = () => {
    setOpen(true);
  };
 React.useEffect(()=>{

 },[])
   const handleClose = () => {
    setOpen(false);
   
  };
     const handleOk = () => {
      if(props.id === 1){
 showToastMessage('Invalid COA segment, please select COA ...', 'error')
      }
      else{
    navigate(props.url, {state: {ids: props.id, names: props.name}})
    setOpen(false);
      }
    
  };


  return(
    <>
     <div variant="outlined" onClick={handleClickOpen}>
       {props.name}
      </div>
       <Dialog open={open} onClose={handleClose}>
        <DialogContent>
         
You have selected the COA:  
 <DialogContentText>
          <b>  {props.name}</b> 
          </DialogContentText>
          <br />
          <Button style={{backgroundColor:'silver', color:'white'}} onClick={handleClose}>Cancel</Button> 
             <Button style={{backgroundColor:'green', color:'white'}}  onClick={handleOk}>Ok</Button>

          </DialogContent>
          </Dialog>
          </>
  )

}