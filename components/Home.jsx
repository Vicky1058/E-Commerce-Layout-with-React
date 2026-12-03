import React from 'react'
import { Row, Col } from 'react-bootstrap'
import products from '../data/products'
import Product from './Product'

function Home() {
  return (
    <>
      <h2 className="my-3">Welcome to Ecommerce Store</h2>

      <h3 className="my-3">Latest Products</h3>

      <Row>
        {products.map((product) => (
          <Col key={product.id} sm={12} md={6} lg={4} xl={3}>
            <Product product={product} />
          </Col>
        ))}
      </Row>
    </>
  )
}

export default Home