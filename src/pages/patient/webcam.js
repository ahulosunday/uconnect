import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import { DocsExample } from '../../components';
import TextField from '@mui/material/TextField';
import { Alert, Modal, Stack, Typography } from '@mui/material';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Autocomplete from '@mui/material/Autocomplete';


import { CButton, CCardBody, CCol, CContainer, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import app from '../../helpers/axiosConfig';
import LoadingButton from '@mui/lab/LoadingButton';
import Goback from '../../components/goback';
import { AuthContext } from '../../context/authContext';
import { useLocation, useNavigate } from 'react-router-dom';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from '../../components/toast';
import 'react-phone-number-input/style.css'

import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";
import { Any } from '@react-spring/web';

const videoConstraints = {
  width: 640,
  height: 480,
  facingMode: "user",
};


const WebcamCapture = () => {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
  }, [webcamRef, setImgSrc]);

  return (

    <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        minScreenshotWidth={180}
        minScreenshotHeight={180}
      />
      <button onClick={capture}>Capture Photo</button>
      {imgSrc && <img src={imgSrc} alt="img" />}
    </Modal>
  );
};

export default WebcamCapture
  