import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import router from './Router/Router.jsx'
import AuthProvider from './Context/AuthProvider.jsx'
import LiveUpdates from './Components/Shared/LiveUpdates.jsx'

// ✅ Import React Query
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// ✅ Create a client
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      {/* ✅ Wrap app with QueryClientProvider */}
      <QueryClientProvider client={queryClient}>
        <LiveUpdates />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </AuthProvider>
  </StrictMode>
)
