import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal'; 
import { addproduct } from '../Redux/productslice';
import { useDispatch } from 'react-redux';

function Addproduct({ping,setping}) {
    const dispatch=useDispatch()
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [newproduct, setnewproduct] = useState({
    name: "",
  name_product: "",
  ref: "",
  price:"",
  qte: "",
  img: ""
  })
  return (
 <>
      <Button variant="primary" onClick={handleShow}>
       Add product
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add</Modal.Title>
        </Modal.Header>
        <Modal.Body>
             <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>name</Form.Label>
        <Form.Control type="text" placeholder="Enter name" onChange={(e)=>setnewproduct({...newproduct, name:e.target.value})} />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>name_product</Form.Label>
        <Form.Control type="text" placeholder="Enter name_product" onChange={(e)=>setnewproduct({...newproduct, name_product:e.target.value})}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Refrence</Form.Label>
        <Form.Control type="text" placeholder="Enter ref_product "  onChange={(e)=>setnewproduct({...newproduct, ref:e.target.value})}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>price</Form.Label>
        <Form.Control type="text" placeholder="Enter price_product"  onChange={(e)=>setnewproduct({...newproduct, price:e.target.value})}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Quantité</Form.Label>
        <Form.Control type="text" placeholder="Enter qte_product"  onChange={(e)=>setnewproduct({...newproduct, qte:e.target.value})}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Image</Form.Label>
        <Form.Control type="text" placeholder="Enter img_product"  onChange={(e)=>setnewproduct({...newproduct, img:e.target.value})} />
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
    dispatch(addproduct(newproduct));
    setping(!ping);
   handleClose();
  }}
>

       Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Addproduct