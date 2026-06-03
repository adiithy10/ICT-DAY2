import { Button } from '@mui/material'
import React from 'react'
import { useState } from 'react'

const Name = () => {
    var [a,seta]=useState()
    const react=()=>{
        seta("react")
    }
    const java=()=>{
        seta("java")
    }
    const python=()=>{
        seta("python")
    }

  return (
    
    <div>
        <h3>welcome {a}</h3> 
       <Button variant='contained' color='success' onClick={react}>react</Button> &nbsp;&nbsp;

       <Button variant='contained'  onClick={java}>java</Button>&nbsp;
       <Button variant='contained' color='error' onClick={python}>python</Button>

        
    </div>
  )
}

export default Name