// import React, { useState, useEffect } from 'react'
// import Product from '../components/Product'
// import { useRouter } from 'next/router'
// function Index({ products }) {
//   const router = useRouter()
//   const [productList, setProductList] = useState(products)
//   const [search, setSearch] = useState("")
//   useEffect(() => {
//     const { updatedId, title, price, newTitle, newPrice } = router.query
//     if (updatedId && title && price) {
//       setProductList(prev =>
//         prev.map(item =>
//           item.id === Number(updatedId)
//             ? { ...item, title: decodeURIComponent(title), price: Number(price) }
//             : item
//         )
//       )
//       router.replace('/product', undefined, { shallow: true })
//     }
//     if (newTitle && newPrice) {
//       const newProduct = {
//         id: Date.now(),
//         title: decodeURIComponent(newTitle),
//         price: Number(newPrice),
//         description: "New product added.",
//         thumbnail: "https://placehold.co/300x200?text=New+Product"
//       }
//       setProductList(prev => [newProduct, ...prev])
//       router.replace('/', undefined, { shallow: true })
//     }
//   }, [router.query])

//   const handleDelete = (id) => {
//     setProductList(prev => prev.filter((item) => item.id !== id))
//   }

//   const handleEdit = (id) => {
//     router.push(`/form?id=${id}`)
//   }
//   const handleAdd = () => {
//     router.push(`/form`)
//   }
//   const filteredProducts = productList.filter(item =>
//     item.title.toLowerCase().includes(search.toLowerCase())
//   )
//   return (
//     <div className="container mt-5">
//       <Product
//         products={filteredProducts}
//         onDelete={handleDelete}
//         onEdit={handleEdit}
//         onAdd={handleAdd}
//         search={search}
//         setSearch={setSearch}
//       />
//     </div>
//   )
// }
// export default Index
// export async function getStaticProps() {
//   const res = await fetch("https://dummyjson.com/products")
//   const data = await res.json()
//   return {
//     props: {
//       products: data.products || []
//     }
//   }
// }
import React, { useState, useEffect } from 'react'
// import Product from '../../components/Product'  // ✅ المسار الصح + .jsx
import { useRouter } from 'next/router'
// import Product from '../../components/Product.jsx'
import Product from '../components/Product'

function Index({ products, totalPrice, generatedAt }) {
  const router = useRouter()
  const [productList, setProductList] = useState(products)
  const [search, setSearch] = useState("")

  useEffect(() => {
    setProductList(products)
  }, [products])

  useEffect(() => {
    const { updatedId, title, price, newTitle, newPrice } = router.query

    if (updatedId && title && price) {
      setProductList(prev =>
        prev.map(item =>
          item._id === updatedId
            ? { ...item, title: decodeURIComponent(title), price: Number(price) }
            : item
        )
      )
      router.replace('/products', undefined, { shallow: true })
    }

    if (newTitle && newPrice) {
      const newProduct = {
        _id: Date.now().toString(),
        title: decodeURIComponent(newTitle),
        price: Number(newPrice),
        description: "New product added.",
        thumbnail: "https://placehold.co/300x200?text=New+Product",
        stock: 0,
        category: "general",
      }
      setProductList(prev => [newProduct, ...prev])
      router.replace('/products', undefined, { shallow: true })
    }
  }, [router.query])

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' })
      setProductList(prev => prev.filter(item => item._id !== id))
    } catch (err) {
      console.error("Delete failed:", err)
    }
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

  const filteredTotal = filteredProducts
    .reduce((sum, p) => sum + p.price, 0)
    .toFixed(2)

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
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/products`
    )
    const data = await res.json()

    return {
      props: {
        products: JSON.parse(JSON.stringify(data.products || [])),
        totalPrice: data.totalPrice || 0,
        generatedAt: new Date().toISOString(),
      },
      revalidate: 60,
    }
  } catch {
    return {
      props: {
        products: [],
        totalPrice: 0,
        generatedAt: new Date().toISOString(),
      },
      revalidate: 60,
    }
  }
}