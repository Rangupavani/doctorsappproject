
import Navbar from './components/Navbar'
import Section from './components/Section'
import Footer from './components/Footer'
import Doctorcard from './components/Doctorcard'
import './components/Styles.css'
import Addnewdoctor from './components/Addnewdoctor'
//import { useState } from 'react'
//import { useEffect } from 'react'
function App() {
   // let [count,setCount]=useState(0)
    // useEffect(()=>{
    //   console.log('running')
    //   console.log('api call')
    // },[ count])
  return (
    <div>
      {/*{count}
      <button onClick={()=>setCount(count+1)}>inc</button> */}
    <Navbar/>
    <Section/>
    <div className="doctorparent">
    <Doctorcard name="Sivaram" specialization="Bones" gender="male"/>
    <Doctorcard name="Teja" specialization="Muscles" gender="male"/>
    <Doctorcard name="Vasavi" specialization="Psycho" gender="female"/>
    <Doctorcard name="Madhu" specialization="Orthocare" gender="male"/>
    <Doctorcard name="Aditya" specialization="Skin Specialist" gender="male"/>
    <Doctorcard name="John" specialization="Lungs" gender="male"/>
    </div>
    <Addnewdoctor/>
    <Footer/>
    </div>
    
  )
}

export default App