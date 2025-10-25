import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export const Header = ()=>{
  let cartValue = useSelector(state => state.cart)
    return(
        <>
<nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">
      <img src="https://www.achieversit.com/assets/images/logo-white.png"   height={'50px'} alt="" />
    </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        {/* Homelink */}
        <li className="nav-item">
          {/* <a    href="#">Home</a> */}
      <Link className="nav-link" to='/index'>Home</Link>
        </li>
        {/* Products */}
        <li className="nav-item">
          {/* <a className="nav-link" href="#">Products</a> */}

          <Link className="nav-link" to='/products'>Products</Link>
          {/* Cart */}
        </li>
           <li className="nav-item">
          <a className="nav-link" href="/cart">Cart <sup>{cartValue.length}</sup></a>
        </li>

       
        <li className="nav-item">
      

          <Link className="nav-link" to='/'>SingUp</Link>
          {/* Cart */}
        </li>

          <li className="nav-item">
      

          <Link className="nav-link" to='/userlist'>UserList</Link>
          {/* userlist */}
        </li>
 

 
       
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
        </>
    )
}