import CartWidget from "./CartWidget"

function NavBar() {

  return (
    <>
        <div className="navbar">
          <h1>Tienda Old Money</h1>
          <ul>
                    <li className="nav-item">
                        <a href="#">Man</a>
                    </li>
                    <li className="nav-item">
                        <a href="#">Woman</a>
                    </li>
                    <li className="nav-item">
                        <a href="#">New Arrivals</a>
                    </li>
                </ul>
                <CartWidget/>
        </div>
    </>
  )
}

export default NavBar