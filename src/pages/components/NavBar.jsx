import Link from 'next/link'
import React from 'react'
function NavBar() {
  return (
    <>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">logo</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <Link class="nav-link active" aria-current="page" href="/Home">Home</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link" href="/products">product</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link" href="/about">about us</Link>
        </li>
      </ul>
      <button className='btn btn-success'>login</button>
    </div>
  </div>
</nav> 
    </>
  )
}
export default NavBar
