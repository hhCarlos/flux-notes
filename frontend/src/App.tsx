import { Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './shared/layouts/MainLayout/MainLayout'
import { Notes } from './modules/notes/pages/Notes';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path='/' element={<h1>Home</h1>} />
        <Route path='/home' element={<h1>Home</h1>} />
        <Route path='/notes' element={<Notes />} />
      </Route>
    </Routes>
  )
}

export default App;
