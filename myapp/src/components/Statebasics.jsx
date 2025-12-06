import { Button, TextField } from '@mui/material';
import React, { useState } from 'react'

const Statebasics = () => {

    var [name, setName] = useState()
    var [value, setValue] = useState()


    const handleInput = (e) => {
        console.log(e.target.value);
        setName(e.target.value)
    }
    
    const submitHandler = () => {
        setValue(name)
    }

  return (
      <div>
          <h2>Welcome {value}</h2>
          <TextField label="Name" variant='outlined' onChange={handleInput} /><br /><br />
          <Button variant='contained' onClick={submitHandler}>Submit</Button>
    </div>
  )
}

export default Statebasics