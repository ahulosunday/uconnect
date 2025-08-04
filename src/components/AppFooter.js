import React from 'react'
import { CFooter } from '@coreui/react'
import BasicSpeedDial from './speedDial'

const AppFooter = () => {
  return (
    <CFooter>
      <div>
      <BasicSpeedDial />
        @ 2023. Hospital AccPro 2.0
      </div>
      <div className="ms-auto">
        <span className="me-1">Powered by</span>
        <a href="#" target="_blank" rel="noopener noreferrer">
         AISNET TECHNOLOGIES LTD
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
