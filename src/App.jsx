
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from "./Navbar.jsx"
import Certs from "./components/Certs.jsx"
import Skills from "./components/Skills.jsx"
import Projects from "./components/Projects.jsx"
import Contacts from "./components/Contacts.jsx"
import Footer from "./components/Footer.jsx"
import About from "./components/About.jsx"
import Login from "./projects/Login.jsx"
import Calculator from "./projects/Calculator.jsx"
import StopWatch from "./projects/StopWatch.jsx"
import DarkMode from "./projects/DarkMode.jsx"
import ToDoList from "./projects/ToDoList.jsx"

import './App.css'


function Home() {

  return (
    <>
      <Navbar />
      <About />
      <Skills />
      <Certs />
      <Projects />
      <Contacts />
      <Footer />
    </>
  )
}


function App() {

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/Login" element={<Login />} />
        <Route path="/projects/Calculator" element={<Calculator />} />
        <Route path="/projects/StopWatch" element={<StopWatch />} />
        <Route path="/projects/DarkMode" element={<DarkMode />} />
        <Route path="/projects/ToDoList" element={<ToDoList />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
