import carrito from "../assets/Carrito.png"

function CartWidget() {

  return (
    <>
        <a href="#carro">
          <img src={carrito} alt="Carrito" className="carrito"/>
        </a>
    </>
  )
}

export default CartWidget