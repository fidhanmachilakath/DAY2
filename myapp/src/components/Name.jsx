import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {

    var [name, setName] = useState()
    
    const sooraj = () => {
        setName("sooraj")
    }

    const siyad = () => {
        setName("siyad")
    }
    
    const thaj = () => {
        setName("thaj")
    }

  return (
      <div><br /><br />
          <h3>Welcome:{name}</h3>
          <br /><br /><Button variant='contained' color='terminal' onClick={sooraj}>sooraj</Button>
          <Button variant='contained' color='error' onClick={siyad}>siyad</Button>
          <Button variant='contained' color='terminal' onClick={thaj}>thaj</Button>
    </div>
  )
}

export default Name