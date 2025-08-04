import * as React from 'react';
import Box from '@mui/material/Box';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FileCopyIcon from '@mui/icons-material/FileCopyOutlined';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import AddToHomeScreenRounded from '@mui/icons-material/AddToHomeScreenRounded'
import PersonRemoveAlt1OutlinedIcon from '@mui/icons-material/PersonRemoveAlt1Outlined';
import HttpsOutlinedIcon from '@mui/icons-material/HttpsOutlined';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/authContext';
import HttpsOutlined from '@mui/icons-material/HttpsOutlined';
import CIcon from '@coreui/icons-react';
import { cilAlarm, cilEnvelopeClosed, cilEnvelopeOpen } from '@coreui/icons';
import { CButton, CFormInput, CFormSelect, CFormTextarea, CModal, CModalBody, CModalFooter, CModalHeader, CModalTitle, CSpinner } from '@coreui/react';
import app from '../helpers/axiosConfig';
import showToastMessage from './toast';
import formatDate from './formatDate';

const actions = [
  { icon: <PersonRemoveAlt1OutlinedIcon />, name: 'Logout' },
  
];

export default function BasicSpeedDial() {
    const {logout, currentUser } = React.useContext(AuthContext);
   

       const ScrollingLongContent2 = () => {
        const [visible, setVisible] = React.useState(false)
        const [loading, setLoading] = React.useState(false)
        const [inputs, setInputs] = React.useState({ to_: '', 
        title: '', content: '', from_: currentUser?.id, 
        items: 'sent', is_read: 0, read_at: formatDate(new Date()),
         type: formatDate(new Date())  })
         const [user, setUser]= React.useState([])

        React.useEffect(()=>{
          const getUser = async()=>{
            setLoading(false)
            await app.get(`/users`)
            .then(res =>{
               setUser(res.data)
            })
            .catch(err=>{
               showToastMessage('Error occured while trying to load data! :' + err, 'error')
            })  
             
            
            }
          getUser();

        }, [])
        const handleChange = e =>{
          setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
      
      }
        const sendMessage = async e =>{
          try{
            if(inputs.title === '' || inputs.content === ''){
              showToastMessage('Fill the form correctly and try again later', 'error')
              return
            }
     setLoading(true)
       await app.post('/notificats/', inputs).then(res=>{
      showToastMessage('Message sent successfully', 'success')
      setLoading(false)
     }).catch(err=>{
      showToastMessage('Error occured. unable to send message ...', 'error')
      setLoading(false)
     })
     
          }
          catch(err){
            showToastMessage('Error occured. unable to send message ...', 'error')
setLoading(false)
          }
        }
        return (
          <>
             <SpeedDial
        ariaLabel="SpeedDial basic example"
        sx={{ position: 'fixed', bottom: '30px', right: '16px' }}
        icon={<CIcon icon={cilEnvelopeClosed} />}
        onClick={() => setVisible(!visible)}
      >
      
      </SpeedDial>
          
            <CModal scrollable visible={visible} onClose={() => setVisible(false)}>
              <CModalHeader>
                <CModalTitle>Send Message ...</CModalTitle>
              </CModalHeader>
              <CModalBody>
                <p>
                 To: <CFormSelect name='to_' onChange={handleChange}>
                  <option value={0}>--select--</option>
                  { user.length === 0? '': user.map((item)=>{
                   return(<option value={item.id}>{item.surname + ' ' + item.othername}</option>)
                  })}
                 </CFormSelect>
                 </p>
                <p>
                  Subject: <CFormInput name='title' value={inputs.title} onChange={handleChange}/>
                   </p>
                <p>
                 Message: <CFormTextarea name='content' value={inputs.content} cols={20}  onChange={handleChange}/>
                </p>
          
              </CModalBody>
              <CModalFooter>
                <CButton color="secondary" onClick={() => setVisible(false)}>
                  Close
                </CButton>
                <CButton disabled={loading} onClick={sendMessage}>
                {loading?<CSpinner component="span" size="sm" aria-hidden="true" />: ''}
                Send
              </CButton>
              
              </CModalFooter>
            </CModal>
          </>
        )
      }
  return (
    <>
 
    <Box>
   <ScrollingLongContent2 />
    </Box>
    </>
  );
}