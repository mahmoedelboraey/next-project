
import React from 'react'
import Product from '../components/Product'

function Index({ products }) {

  const handleDelete = (id) => {
    console.log("delete id:", id)
  }

  const handleEdit = (id) => {
    console.log("edit id:", id)
  }

  const handleAdd = () => {
    console.log("add product")
  }

  return (
    <div className="container mt-5">
      <Product
        products={products}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onAdd={handleAdd}
      />
    </div>
  )
}

export default Index

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/products")
  const data = await res.json()

  return {
    props: {
      products: data.products || []
    }
  }
}