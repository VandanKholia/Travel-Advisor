import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CreateTrip from './components/create-trip/CreateTrip.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header  from './components/Header.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'
import "bootstrap/dist/css/bootstrap.min.css";
import ViewTrip from './viewTrip/[tripID]/index.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>
  },
  {
    path: '/create-Trip',
    element: <CreateTrip/>
  },
  {
    path: '/viewTrip/:tripID',
    element: <ViewTrip/>
  }
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID}>
    <Header/>
    <RouterProvider router={router}/>
    </GoogleOAuthProvider> 
  </StrictMode>
)
