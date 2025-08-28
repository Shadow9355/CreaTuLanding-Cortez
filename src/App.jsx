import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import ILC from './components/ILC'

function App() {

  return (
    <>
      <NavBar/>
      <div className='cards-container'>
        <ILC producto="Pantalones de lino" precio="15000"/>
        <ILC producto="Sweter" precio="12000"/>
        <ILC producto="Chomba Polo" precio="10000"/>
      </div>
    </>
  )
}

export default App
