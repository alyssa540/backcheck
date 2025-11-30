import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal'; 
import { addproduct, editproduct } from '../Redux/productslice';
import { useDispatch } from 'react-redux';

function Editproduct({el,ping,setping}) {
    const dispatch=useDispatch()
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [edited, setedited] = useState({
    name:el?.name,
  name_product: el?. name_product,
  ref: el?.ref,
  price:el?.price,
  qte: el?.qte,
  img: el?.img
  })
  return (
 <>
      <Button variant="primary" onClick={handleShow}>
       Edit product
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
             <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>name</Form.Label>
        <Form.Control type="text" placeholder={el?.name} onChange={(e)=>setedited({...edited, name:e.target.value})} />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>name_product</Form.Label>
        <Form.Control type="text" placeholder={el?.name_product} onChange={(e)=>setedited({...edited, name_product:e.target.value})}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Refrence</Form.Label>
        <Form.Control type="text" placeholder={el?.ref}  onChange={(e)=>setedited({...edited, ref:e.target.value})}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>price</Form.Label>
        <Form.Control type="text" placeholder={el?.price}  onChange={(e)=>setedited({...edited, price:e.target.value})}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Quantité</Form.Label>
        <Form.Control type="text" placeholder={el?.qte} onChange={(e)=>setedited({...edited, qte:e.target.value})}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Image</Form.Label>
        <Form.Control type="text" placeholder={el?.img} onChange={(e)=>setedited({...edited, img:e.target.value})} />
      </Form.Group>
        </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
         <Button 
  variant="primary" 
  onClick={() => {
    dispatch(editproduct({id:el?._id, edited}));
    setping(!ping);
   handleClose();
  }}
>

       edit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Editproduct