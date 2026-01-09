import React from 'react'

import Product from './Product'

const ProductList = ({ products }) => {
  return (
    <div>
      {products.map(item => (
        <Product key={item.id} product={item} />
      ))}
    </div>
  )
}

export default ProductList