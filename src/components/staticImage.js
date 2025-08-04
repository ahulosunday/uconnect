import * as React from 'react';
import Box from '@mui/material/Box';
import { Avatar, Button, Paper, Typography } from '@mui/material';
import baseURLStatic from '../helpers/imageUrl';
import app from '../helpers/axiosConfig';
import moment from 'moment';
import DocsExample from './DocsExample';
import { AiFillAlert, AiFillFileAdd, AiTwotoneBell, AiTwotonePhone } from 'react-icons/ai';
import { BsAlarm, BsCalendar, BsEnvelope, BsInfo, BsPerson, BsUpcScan } from 'react-icons/bs';
import SetWeight from './setweight';
import VariantAvatars from './lineTitle';



export default function ImageUl(props){
 const [data, setData] = React.useState([])
 const [alerts, setAlerts] = React.useState([])
 const [value, setValue] = React.useState([])
 const [insurance, setInsurance] = React.useState([])
 const [hmo, setHmo] = React.useState([])

  React.useEffect(()=>{
    const loadpatient = async e =>{
     try{
  await app.get(`/patient/${props?.id}`).then(async res=>{
    setData(res.data)
    if(res.data.has_insurance === 1){
      await app.get(`/patient-insurance/1/${props?.id}`).then(re=>{
       setValue(re.data)
       setInsurance(re.data.insurance)
       setHmo(re.data.hmo)

       
      })
    }
  })
     }catch(err){

     } 
    }
    loadpatient()
  const alert = async e =>{
    try{
     await app.get(`/alert/a/${props?.id}`).then(res=>{
       setAlerts(res.data)
     })
    }catch(err){

    }
  }
  alert();
  }, [])
return(
  <>
<Box
style={{backgroundColor:'lightcyan', color:'green'}}
sx={{
  display: 'flex',
  fontSize: '9px',
  flexWrap: 'wrap',
  borderColor: 'GrayText',
  '& > :not(style)': {
    m: 1,

  },
}}
>
  <Avatar alt="Remy Sharp" style={{ width: 80,
    height: 80 }} src={ `${baseURLStatic}${data?.photo}`} />
  
  
 <Typography component="span" style={{fontFamily:'cursive', fontSize:'14px', width:'40%'}}
 >
  <AiTwotoneBell />Hospital ID:  {data?.hospital_id} 
  <br /><BsPerson /> {data?.complete_name}
  <br /><AiTwotonePhone /> {data?.phone}
  <br /><BsEnvelope /> {data?.email}
      
 </Typography>

 <Typography style={{fontFamily:'cursive', fontSize:'14px', width:'40%'}}>
 <span style={{color:'red'}}>Age: {moment().diff(data?.date_of_birth, 'years',false)}yrs</span>
  
  <br /> Gender: {data?.gender}
  <br />{data?.has_insurance ===1? <>
  Insurance:{insurance?.name}  <br />
   <span style={{fontSize:'12px'}}>HMO: {hmo?.name}</span>
  </> :''
  }
 </Typography>
</Box>
<hr />
<SetWeight id={props?.id}/>
</>
)
}
{/**
 <Typography style={{fontFamily:'cursive', fontSize:'16px', width:'20%'}}>
  <div style={{color:'red'}}>{alerts?.alert === undefined? '':<><BsUpcScan size={20} />{alerts?.alert}</>}</div>
 </Typography>
 <br />
  */}