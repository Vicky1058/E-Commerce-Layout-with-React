import React, { useContext } from "react";
import { Card, Button } from "react-bootstrap";
import { CartContext } from "../context/CartContext";

function Product({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <Card className="my-3 p-3 rounded">
      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: "200px", objectFit: "contain" }}
      />

      <Card.Body>
        <Card.Title>{product.name}</Card.Title>

        <Card.Text>{product.description}</Card.Text>

        <h5>₹{product.price}</h5>

        <Button
          variant="primary"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Product;