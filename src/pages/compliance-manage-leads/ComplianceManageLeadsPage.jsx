import React from 'react'
import DashboardLayout from '../../app/layouts/DashboardLayout'
import ComplianceManageLeads from './ComplianceManageLeads'
import ComplianceLayout from '../../app/layouts/ComplianceLayout'

const ComplianceManageLeadsPage = () => {
  return (
    <ComplianceLayout>
      <ComplianceManageLeads />
    </ComplianceLayout>
  )
}

export default ComplianceManageLeadsPage