import React from 'react'
import DashboardLayout from '../../app/layouts/DashboardLayout'
import ManageLeads from './ManageLeads'
import OperationsInputterAsideBar from '../../components/asidebar/OperationsInputterAsideBar'
import OperationsInputterLayout from '../../app/layouts/OperationInputterLayout'

const ManageLeadsPage = () => {
  return (
    <OperationsInputterLayout>
      <ManageLeads />
    </OperationsInputterLayout>
  )
}

export default ManageLeadsPage