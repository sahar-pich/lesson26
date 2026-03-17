import './App.css'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import User from './components/User'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import NotFound from './components/NotFound'
import Search from './components/Search'

function App() {

  return (
    <>
      <BrowserRouter basename='lesson26'>
        {/* <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink> */}
        {/* <NavLink to="/login">Login</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink> */}
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/user/:id' element={<User />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/dashboard' element={<Dashboard />}></Route>
          <Route path='/*' element={<NotFound />}></Route>
          <Route path='/search' element={<Search />}></Route>
        </Routes>
      </BrowserRouter>



    </>
  )
}

export default App
