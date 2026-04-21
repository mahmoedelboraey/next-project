import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

function Form() {
  const router = useRouter()
  const { id } = router.query

  const [formData, setFormData] = useState({
    title: '',
    price: ''
  })
  useEffect(() => {
    if (id) {
      fetch(`/api/products/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            title: data.title,
            price: data.price
          })
        })
        .catch(err => console.error("Failed to fetch product:", err))
    }
  }, [id])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (id) {

      router.push(`/products?updatedId=${id}&title=${encodeURIComponent(formData.title)}&price=${formData.price}`)
    } else {
      router.push(`/products?newTitle=${encodeURIComponent(formData.title)}&newPrice=${formData.price}`)
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h2 className="mb-4">{id ? "✏️ Edit Product" : "➕ Add Product"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-bold">Product Name</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter product name"
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Price ($)</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            placeholder="Enter price"
          />
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-dark px-5" type="submit">
            {id ? "Update" : "Add"}
          </button>
          <button
            className="btn btn-outline-secondary px-4"
            type="button"
            onClick={() => router.push('/products')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default Form