import DefaultLogo from '../img/logo2.png'
import { useEffect } from "react"
import React, { useContext, useRef } from 'react';
import app from '../helpers/axiosConfig';
const PrintHeader = ()=>{
    const [info, setInfo] = React.useState([])
useEffect(()=>{
    
const info = async()=>{
    try{
  await app.get('/info').then(res=>{
    setInfo(res.data)
  }).catch(err=>{
  
  })
  
    }
    catch(err){
  
    }
   }
   info()
})
return(
    <tr>
        <td>
        <img src={DefaultLogo} height={60} /><br/>
        </td>
         <td><b> {info.name}<br/>
         {info.address}<br/>
         {info.phone} / {info.email}
         </b></td>
          </tr>
)
}
export default PrintHeader