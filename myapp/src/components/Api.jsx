import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Api = () => {
    var [user, setUser] = useState([])
    
    axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res) => {
    
        console.log(res.data)
        setUser(res.data)
    })
    return (
      
        <div>
            <br /><br /><br /><br />
          <TableContainer>
              <Table>
                  <TableHead>
                      <TableRow>
                          <TableCell>Name</TableCell>
                          <TableCell>Username</TableCell>
                          <TableCell>Email</TableCell>
                          <TableCell>City</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                    <TableRow>
                        <TableCell>Fidhan</TableCell>
                        <TableCell>fiidhaaaan</TableCell>
                        <TableCell>fidhanm01@gmail.com</TableCell>
                        <TableCell>Paris</TableCell>
                    </TableRow>                   
                        {user.map((val) => {
                            return (
                                
                                <TableRow>
                                    <TableCell>{val.name}</TableCell>
                                    <TableCell>{val.username}</TableCell>
                                    <TableCell>{val.email}</TableCell>
                                    <TableCell>{val.address.city}</TableCell>                                    
                                </TableRow>
                            )
                        })}
                  </TableBody>
              </Table>
          </TableContainer>
        <br /><br /><br /><br />
    </div>
  )
}

export default Api