import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { deleteproduct } from '../Redux/productslice';
import { useDispatch } from 'react-redux';
import Editproduct from './Editproduct';

function ProductCard({el,ping,setping}) {
 const dispatch=useDispatch()
    return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={el?.img}/>
      <Card.Body>
        <Card.Title>{el?.name_product}</Card.Title>
        {el?.name}
        <Card.Text>
          {el?.price}
        </Card.Text>
        <Button variant="primary" onClick={()=>{dispatch(deleteproduct(el?._id)); setping(!ping)}}>delete</Button>
     <Editproduct el={el} ping={ping} setping={setping}/>
      </Card.Body>
    </Card>
  )
}

export default ProductCard