import React from 'react'
import {Button, TextField} from '@mui/material';


const Signup = () => {
  return (
    <div>
      <h2>Signup</h2>
      <TextField label="Email" variant="standard"></TextField><br /><br />
      <TextField label="Phone Number" variant="standard"></TextField><br /><br />
      <input type="button" value="Signup" />
      
   </div>
  )
}

export default Signup