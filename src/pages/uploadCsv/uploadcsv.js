import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Chip, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableDataCell } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

import Papa from 'papaparse';

function CsvUploader() {
  const [csvData, setCsvData] = useState([]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true, // Treat the first row as headers
        complete: (results) => {
          setCsvData(results.data);
        },
        error: (error) => {
          console.error("CSV parsing error:", error);
        }
      });
    }
  };
  const sendDataToBackend = async () => {
    try {
         await app.post('/csv/', csvData).then( res=>{
             console.log('Data uploaded:', csvData);
         })
        /*
      const response = await fetch('/csv/', { // Replace with your backend endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(csvData),
      });
      const result = await response.json();
      console.log('Data uploaded:', result);

      // Handle success or error messages
*/
    } catch (error) {
      console.error('Error sending data to backend:', error);
    }
  };

  return (
    <div>
        <p>You are allow to upload .csv file only</p>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button onClick={sendDataToBackend} disabled={csvData.length === 0}>
        Upload to Database
      </button>
    </div>
  );
}

export default CsvUploader;