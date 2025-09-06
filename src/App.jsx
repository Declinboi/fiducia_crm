import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './app/routes/AppRoutes'
import { CustomNotification } from './components/Notification/CustomNotification'

function App() {

  return (
    <BrowserRouter>
      <CustomNotification/>
      <AppRoutes/>
    </BrowserRouter>
  )
}

export default App
