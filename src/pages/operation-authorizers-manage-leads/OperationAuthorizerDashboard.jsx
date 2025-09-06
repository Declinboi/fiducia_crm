import React from 'react'
import OperationsInputterLayout from '../../app/layouts/OperationInputterLayout'
// import OperationInputterDashboard from '../operations-inputter/OperationInputterDashboard'
import OperationAuthorizerLayout from '../../app/layouts/OperationAuthorizerLayout'
import OperationAuthDashboard from './OperationAuthDashboard'
// import OperationsInputterDashboard from '../operations-inputter/OperationsInputterDashboard'


const OperationsAuthorizerDashboard = () => {
  return (
    <OperationAuthorizerLayout>
      <OperationAuthDashboard />
    </OperationAuthorizerLayout>
  )
}

export default OperationsAuthorizerDashboard