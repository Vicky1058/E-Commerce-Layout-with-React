import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Button, ListGroup, Row, Col } from "react-bootstrap";
import Product from "../Product";

function CartScreen() {

  const { cartItems, removeFromCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <>
      <h2 className="my-3">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <h5>Your Cart is Empty</h5>
      ) : (
        <>
          <ListGroup variant="flush">
            {cartItems.map((item, index) => (
              <ListGroup.Item key={index}>
                <Row className="align-items-center">
                  <Col md={3}>
                    <img
                      src={item.image}
                      alt={item.name}
                      width="80"
                    />
                  </Col>

                  <Col md={3}>
                    {item.name}
                  </Col>

                  <Col md={2}>
                    ₹{item.price}
                  </Col>

                  <Col md={4}>
                    <Button
                      variant="danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>

          <h4 className="mt-3">Total: ₹{totalPrice}</h4>
        </>
      )}
    </>
  );
}

export default CartScreen;