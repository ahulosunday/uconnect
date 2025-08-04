import * as React from 'react';
import Box from '@mui/material/Box';
import { BottomNavigationAction, Button, Paper, Typography } from '@mui/material';
import baseURLStatic from '../helpers/imageUrl';
import app from '../helpers/axiosConfig';
import moment from 'moment';
import DocsExample from './DocsExample';
import { AiFillAlert, AiFillFileAdd, AiTwotoneBell, AiTwotonePhone } from 'react-icons/ai';
import { BsAlarm, BsArrowDownRightSquareFill, BsCalendar, BsEnvelope, BsInfo, BsPerson, BsUpcScan } from 'react-icons/bs';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange } from '@mui/material/colors';
import RestoreIcon from '@mui/icons-material/Restore';
import BottomNavigation from '@mui/material/BottomNavigation';
import ScaleIcon from '@mui/icons-material/Scale';
import FolderIcon from '@mui/icons-material/Folder';
import HeightIcon from '@mui/icons-material/Height';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SensorOccupiedIcon from '@mui/icons-material/SensorOccupied';
import CameraFrontIcon from '@mui/icons-material/CameraFront';
import PublicOffIcon from '@mui/icons-material/PublicOff';
import { DatePicker, DateRangePicker } from 'rsuite';

export default function SetWeight(props){
const [value, setValue] = React.useState('recents');
const [data, setData] = React.useState([])
const [show, setShow] = React.useState(true)
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  React.useEffect(()=>{
    const findMax = async e =>{
        await app.get(`/selectMax/${props?.id}`).then(res=>{
          if(res.data[0][0] === undefined) setShow(false)
        setData(res.data[0][0])
        })
    }
    findMax()
  }, [props])

    return(<>
        { show?
        
        <BottomNavigation  value={value} onChange={handleChange}>
        <BottomNavigationAction
        label={data?.weight + 'Kg'}
        title="Weight"
        value="recents"
        icon={<ScaleIcon />}
      />
       <BottomNavigationAction
        label={data?.height + 'm'}
        value="recents"
        title='Height'
        icon={<HeightIcon />}
      />
       <BottomNavigationAction
        label={data?.temperature + 'c'}
         title="Temperature"
        value="recents"
        icon={<DeviceThermostatIcon />}
      />
       <BottomNavigationAction
        label={data?.respiration + '/min'}
        title="Respiration"
        value="recents"
        icon={<SensorOccupiedIcon />}
      />
       <BottomNavigationAction
        label={data?.bmi}
        title="BMI"
        value="recents"
        icon={<CameraFrontIcon />}
      />
       <BottomNavigationAction
        label={data?.pulse}
        title="Pulse"
        value="recents"
        icon={<PublicOffIcon />}
      />
       <BottomNavigationAction
        label={moment(data?.createdAt).format('llll')}
        title="Done on"
        value="recents"
        icon={<BsArrowDownRightSquareFill/>}
      />
      </BottomNavigation>
      :''} </>
    )
}