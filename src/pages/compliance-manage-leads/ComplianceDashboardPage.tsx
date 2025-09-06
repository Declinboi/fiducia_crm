import React from 'react'
import OperationsInputterLayout from '../../app/layouts/OperationInputterLayout'
// import OperationInputterDashboard from '../operations-inputter/OperationInputterDashboard'
import OperationAuthorizerLayout from '../../app/layouts/OperationAuthorizerLayout'
import ComplianceDashboard from './ComplianceDashboard'
import ComplianceLayout from '../../app/layouts/ComplianceLayout'
// import OperationAuthDashboard from './OperationAuthDashboard'
// import OperationsInputterDashboard from '../operations-inputter/OperationsInputterDashboard'


const ComplianceDashboardPage = () => {
  return (
    <ComplianceLayout>
      <ComplianceDashboard />
    </ComplianceLayout>
  )
}

export default ComplianceDashboardPage