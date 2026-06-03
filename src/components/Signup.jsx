import { Button, ButtonGroup, FormControl, FormLabel, RadioGroup, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h3>Sign up page</h3>
        <TextField label="Name" variant='outlined'/> <br /> <br />
        <TextField label="email" variant='outlined'/> <br /> <br />
        <TextField label="Gender" variant='outlined'/> <br /> <br />
        <TextField label="Phone Number" variant='outlined'/> <br />
       <TextField label="City" variant='outlined'/>  <br /> <br />  
        <TextField label="Dob" variant='outlined'/> <br /> <br />
        <ButtonGroup 
        disableElevation
        variant="contained" 
        aria-label="Disabled button group">
            <Button>Sign up</Button>
            <Button>Previous page</Button>
        </ButtonGroup>
    </div>
  )
}
export default Signup