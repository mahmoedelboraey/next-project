import Link from 'next/link';
import React, { useState } from 'react'

function Product({ products, onDelete, onEdit, onAdd }) {

  const [expanded, setExpanded] = useState({})

  if (!products || products.length === 0) {
    return <p>Loading...</p>
  }

  const chunkSize = 3;
  const groupedProducts = [];

  for (let i = 0; i < products.length; i += chunkSize) {
    groupedProducts.push(products.slice(i, i + chunkSize));
  }

  const toggle = (id) => {
    setExpanded(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  return (
    <div className="position-relative">
      <button
        onClick={onAdd}
        className="btn btn-info position-absolute"
        style={{ right: "0" }}

      >
        + Add Product
      </button>

      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          {groupedProducts.map((group, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
            >
              <div className="container">
                <div className="row justify-content-center">
                  {group.map((item) => (
                    <div
                      key={item.id}
                      className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3"
                    >
                      <div className="card h-100 shadow-sm">

                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="card-img-top"
                          style={{ height: '200px', objectFit: 'cover' }}
                        />

                        <div className="card-body">
                          <h5 className="card-title">{item.title}</h5>

                          <p className="card-text">
                            {expanded[item.id]
                              ? item.description
                              : item.description.slice(0, 60) + "..."}
                          </p>

                          <button
                            onClick={() => toggle(item.id)}
                            className="btn btn-link p-0 text-black"
                          >
                            {expanded[item.id] ? "show less" : "see more"}
                          </button>
                        </div>
                        <div className="d-flex mb-3 me-3 justify-content-end">
                          <button
                            className="btn btn-info btn-sm ms-2"
                            onClick={() => onEdit(item.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm ms-2"
                            onClick={() => onDelete(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          ))}

        </div>

        {/* arrows */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span className="custom-arrow">&lt;</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="custom-arrow">&gt;</span>
        </button>

      </div>
    </div>
  )
}

export default Product