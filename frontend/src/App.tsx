import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './shared/layouts/MainLayout/MainLayout'
import { Notes } from './modules/notes/pages/Notes';
import AuthLayout from './shared/layouts/AuthLayout/AuthLayout';
import { Login } from './modules/auth/pages/Login/Login';
import { ForgotPassword } from './modules/auth/pages/ForgotPassword/ForgotPassword';
import { Register } from './modules/auth/pages/Register/Register';

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route 
          path='/login'
          element={<Login />}
        />
        <Route 
          path='/forgot-password'
          element={<ForgotPassword />}
        />
        <Route 
          path='/register'
          element={<Register />}
        />
      </Route>

      <Route element={<MainLayout />}>
        <Route path='/home' element={<h1>Home</h1>} />
        <Route path='/notes' element={<Notes />} />
      </Route>

      <Route 
        path='/'
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />

      <Route
        path='*'
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />
    </Routes>
  )
}

export default App;
