import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div>
          <AppBar>
              <Toolbar>
                  <h4>Myapp</h4>&nbsp;&nbsp;
                  <Link to="/Login">
                      <Button variant='contained'>Login</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to="/">
                      <Button variant='contained'>Signup</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to="/State">
                      <Button variant='contained'>Click</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to="/Count">
                      <Button variant='contained'>Count</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to="/Name">
                      <Button variant='contained'>Name</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to="Api">
                      <Button variant='contained'>Api</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to="/Product">
                      <Button variant='contained'>Product</Button>
                  </Link>
              </Toolbar>
          </AppBar>
    </div>
  )
}

export default Navbar