import './App.css'
import Login from './components/Login'
import WeeklyTasks from './components/WeeklyTasks'
import {BrowserRouter,Route, Routes} from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />}/>
        <Route path='/tasks' element={<WeeklyTasks />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
