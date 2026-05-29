import { useState } from 'react'
import './App.css'
import TaskBoard from './components/TaskBoard'

function App() {

  return (
    <>
      <section id="center">
        <TaskBoard />
      </section>

      {/* <div className="ticks"></div> */}
      {/* <section id="spacer"></section> */}
    </>
  )
}

export default App
