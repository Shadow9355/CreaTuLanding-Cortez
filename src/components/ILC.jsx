function ILC({producto, precio}) {

  return (
    <>
          <div className="card">
            <h3>Producto: {producto}</h3>
            <h4>Precio: ${precio}</h4>
          </div>
    </>
  )
}

export default ILC