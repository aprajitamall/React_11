import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student from './Student'

function App() {
  
  return (
    <>
     <Student name={'Aprajita Mall'} course={'Computer Science'} marks={90}/>
     <Student name={'Saumya Shukla'} course={'Information Technology'} marks={82}/>
      <Student name={'Anuj Yadav'} course={'Electronics'} marks={78}/>
    </>
  )
}

export default App
