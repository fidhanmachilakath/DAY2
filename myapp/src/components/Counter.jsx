import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {

    var [num, setNum] = useState(0)

    const increment = () => {
        setNum  (num + 1)
    }

    const decrement = () => {
        setNum (num - 1)
    }
    
    
    return (
        <div>
            <h2>Count:{num}</h2>
            <Button variant='contained' onClick={increment}>+</Button>
            &nbsp;&nbsp;
            <Button variant='contained' onClick={decrement}>-</Button>
        </div>
    )
}

export default Counter