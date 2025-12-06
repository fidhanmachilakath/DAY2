import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { Grid } from '@mui/material';

const Product = () => {
    var [product, setProduct] = useState([])

    axios.get("https://fakestoreapi.com/products")
        .then((res) => {

            console.log(res.data)
            setProduct(res.data)
        })
    
  return (
      <div>
          {
              product.map((val) => { 
              return (
                  
              
          <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                  sx={{ height: 270 }}
                          image={val.image}
                  title="green iguana"
              />
              <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                              {val.image}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                              {val.description}
                  </Typography>
              </CardContent>
              <CardActions>
                  <Button size="small">Share</Button>
                  <Button size="small">Learn More</Button>
              </CardActions>
                  </Card>
              )
          })}
    </div>
  )
}

export default Product