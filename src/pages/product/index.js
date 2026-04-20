import React, { useState, useEffect } from 'react'
import Product from '../components/Product'
import { useRouter } from 'next/router'
function Index({ products }) {
  const router = useRouter()
  const [productList, setProductList] = useState(products)
  const [search, setSearch] = useState("")
  useEffect(() => {
    const { updatedId, title, price, newTitle, newPrice } = router.query
    if (updatedId && title && price) {
      setProductList(prev =>
        prev.map(item =>
          item.id === Number(updatedId)
            ? { ...item, title: decodeURIComponent(title), price: Number(price) }
            : item
        )
      )
      router.replace('/product', undefined, { shallow: true })
    }
    if (newTitle && newPrice) {
      const newProduct = {
        id: Date.now(),
        title: decodeURIComponent(newTitle),
        price: Number(newPrice),
        description: "New product added.",
        thumbnail: "https://placehold.co/300x200?text=New+Product"
      }
      setProductList(prev => [newProduct, ...prev])
      router.replace('/', undefined, { shallow: true })
    }
  }, [router.query])

  const handleDelete = (id) => {
    setProductList(prev => prev.filter((item) => item.id !== id))
  }

  const handleEdit = (id) => {
    router.push(`/form?id=${id}`)
  }
  const handleAdd = () => {
    router.push(`/form`)
  }
  const filteredProducts = productList.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="container mt-5">
      <Product
        products={filteredProducts}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onAdd={handleAdd}
        search={search}
        setSearch={setSearch}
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