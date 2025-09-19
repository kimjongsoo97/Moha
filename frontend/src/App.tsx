
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './router'

function App() {
  return (
    <div className="min-w-sm max-w-xl mx-auto">
    <BrowserRouter basename={__BASE_PATH__}>
      <div className="min-h-screen">
        <AppRoutes />
      </div>
    </BrowserRouter>
    </div>
  )
}

export default App
