import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

function NavBar() {
  const { data: session } = useSession()

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">logo</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" href="/products">Products</Link>
            </li>
           
            <li className="nav-item">
              <Link className="nav-link" href="/about">About Us</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            {session ? (
              <>
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt="avatar"
                    style={{ width: "32px", height: "32px", borderRadius: "50%" }}
                  />
                )}
                <span className="me-2 fw-bold">{session.user?.name}</span>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => signOut({ callbackUrl: "/products" })}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-success btn-sm">
                  Login
                </Link>
                <Link href="/register" className="btn btn-outline-dark btn-sm">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavBar