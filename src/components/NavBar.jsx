import React from 'react'

import { AppBar, Button, Toolbar } from '@mui/material'
import { Link, Links } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>My App</h3> &nbsp;&nbsp;
                <Link to='/login'>
                <Button variant='contained' color='secondary'>Login</Button> 
                </Link>&nbsp;&nbsp;

            <Link to='/signup'>
                <Button variant='contained' color='secondary'>Sign up</Button>
                </Link> &nbsp;&nbsp;
             <Link to='/state'>
                <Button variant='contained' color='secondary'>state</Button>
         </Link> &nbsp;&nbsp; 
         <Link to='/counter'>
         <Button variant='contained'color='secondary'>counter</Button>
         </Link>  &nbsp;&nbsp;
         <Link to='/name'>
         <Button variant='contained' color='secondary'>name</Button>
        </Link> &nbsp;&nbsp;
        <Link to='/api'>
        <Button variant='contained' color='secondary'>api</Button>
        </Link>&nbsp;&nbsp;
        <Link to='/Product'>
        <Button variant='contained' color='secondary'>Product</Button>
        </Link>
            </Toolbar>
        </AppBar>
        <br /><br /><br /><br />
    </div>
  )
}

export default NavBar