import LoadingButton from "@mui/lab/LoadingButton/LoadingButton"
import { useNavigate } from "react-router-dom"
import SendIcon from '@mui/icons-material/Cancel';


const Back = () =>{
   
const handleBack = e =>{

   history.back()
}

    return(
        <LoadingButton
          size="small"
          onClick={handleBack}
          variant="contained"
          style={{backgroundColor:'GrayText'}}
           endIcon={<SendIcon />}
          loadingPosition="end"
        >
          <span>Back</span>
        </LoadingButton>
        
    )
}
export default Back