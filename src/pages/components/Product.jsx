import React, { useState } from 'react'

function Product({ products, onDelete, onEdit, onAdd, search, setSearch }) {
  const [expanded, setExpanded] = useState({})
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
        style={{ right: "-20px", top: "-40px" }}
      >
        + Add Product
      </button>

      <div className='d-flex justify-content-center'>
        <input
          type="text"
          className='form-control w-50 text-center mb-3'
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {groupedProducts.length === 0 ? (
        <div className="text-center mt-5">
          <p className="text-muted fs-5">No products found for "<strong>{search}</strong>"</p>
        </div>
      ) : (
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
                        key={item._id}
                        className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3"
                      >
                        <div className="card h-100 shadow-sm">
                          <img
                            src={item.thumbnail || "https://placehold.co/300x200?text=No+Image"}
                            alt={item.title}
                            className="card-img-top"
                            style={{ height: '200px', objectFit: 'cover' }}
                          />
                          <div className="card-body">
                            <h5 className="card-title">{item.title}</h5>
                            <p className="card-text">
                              {item.description
                                ? expanded[item._id]
                                  ? item.description
                                  : item.description.slice(0, 60) + "..."
                                : "No description."}
                            </p>
                            <p className="card-text fw-bold text-success">${item.price}</p>
                            {item.description && (
                              <button
                                onClick={() => toggle(item._id)}
                                className="btn btn-link p-0 text-black"
                              >
                                {expanded[item._id] ? "show less" : "see more"}
                              </button>
                            )}
                          </div>
                          <div className="d-flex mb-3 me-3 justify-content-end">
                            <button
                              className="btn btn-info btn-sm ms-2"
                              onClick={() => onEdit(item._id)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-danger btn-sm ms-2"
                              onClick={() => onDelete(item._id)}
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
      )}
    </div>
  )
}

export default Product