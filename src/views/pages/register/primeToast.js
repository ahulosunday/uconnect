import React, { useRef } from 'react';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import 'primereact/resources/themes/saga-green/theme.css';
import 'primereact/resources/primereact.min.css';


const  PositionDemo = (msg, severity) => {
    const toastTopRight = useRef(null);
   

    const showMessage = (msg, ref, severity) => {
        const label = msg;

        ref.current.show({ severity: severity, summary: label, life: 3000 });
    };

    switch(severity){
        case 'success':
            showMessage = (msg, toastTopRight, 'success')
        break
        case 'info':
            showMessage = (msg, toastTopRight, 'info')
        break
        case 'warning':
            showMessage = (msg, toastTopRight, 'warn')
        break
        case 'error':
            showMessage = (msg, toastTopRight, 'error')
        break
       }
             

    return (
       
         <Toast ref={toastTopRight} position="top-right" />
        
       
    )
}
         export default PositionDemo