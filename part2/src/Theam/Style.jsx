import {useState} from 'react'
import './Mode.css'

function Style() {
      
     const[Darkmode,setDarkmode]= useState(true)

 
      function Click(){
          setDarkmode(Darkmode==false)
        }
  return (
    <div className={ Darkmode ? "Light": "Dark"}>
      <button onClick={Click}>click me</button>
    </div>
  )
}

export default Style
